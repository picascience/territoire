(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ur=`attached`,cs=1e3,fu=1001,pu=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,ee=1028,O=1029,k=1030,A=1031,te=1033,j=33776,M=33777,ne=33778,re=33779,ie=35840,N=35841,ae=35842,oe=35843,se=36196,ce=37492,le=37496,ue=37488,de=37489,fe=37490,pe=37491,me=37808,he=37809,ge=37810,_e=37811,ve=37812,ye=37813,be=37814,xe=37815,Se=37816,Ce=37817,we=37818,Te=37819,Ee=37820,et=37821,tt=36492,nt=36494,rt=36495,it=36283,at=36284,ot=36285,st=36286,ct=2300,lt=2301,ut=2302,P=2303,dt=2400,ft=2401,pt=2402,F=2500,mt=3200,ht=`srgb`,I=`srgb-linear`,gt=`linear`,_t=`srgb`,vt=7680,yt=35044,bt=35048,xt=2e3;function St(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Ct={};function wt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Et(...e){let t=e.join(` `);t in Ct||(Ct[t]=!0,L(...e))}var en={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},nn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),rn=1234567,an=Math.PI/180,on=180/Math.PI;function sn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(nn[e&255]+nn[e>>8&255]+nn[e>>16&255]+nn[e>>24&255]+`-`+nn[t&255]+nn[t>>8&255]+`-`+nn[t>>16&15|64]+nn[t>>24&255]+`-`+nn[n&63|128]+nn[n>>8&255]+`-`+nn[n>>16&255]+nn[n>>24&255]+nn[r&255]+nn[r>>8&255]+nn[r>>16&255]+nn[r>>24&255]).toLowerCase()}function z(e,t,n){return Math.max(t,Math.min(n,e))}function cn(e,t){return(e%t+t)%t}function ln(e,t,n){return(1-n)*e+n*t}function un(e){return 2**Math.floor(Math.log2(e))}function dn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function fn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function pn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var mn={DEG2RAD:an,RAD2DEG:on,generateUUID:sn,clamp:z,euclideanModulo:cn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:ln,damp:function(e,t,n,r){return ln(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(cn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(rn=e);let t=rn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*an},radToDeg:function(e){return e*on},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:un,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:L(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:pn,denormalize:fn},B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(z(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_n.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_n.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gn.copy(this).projectOnVector(e),this.sub(gn)}reflect(e){return this.sub(gn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gn=new V,_n=new hn,vn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Et(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(yn.makeScale(e,t)),this}rotate(e){return Et(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(yn.makeRotation(-e)),this}translate(e,t){return Et(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(yn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yn=new vn,bn=new vn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xn=new vn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Sn=function(){let e={enabled:!0,workingColorSpace:I,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Cn(e.r),e.g=Cn(e.g),e.b=Cn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=wn(e.r),e.g=wn(e.g),e.b=wn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[I]:{primaries:t,whitePoint:r,transfer:gt,toXYZ:bn,fromXYZ:xn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:bn,fromXYZ:xn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}}),e}();function Cn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function wn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Tn,En=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Tn===void 0&&(Tn=St(`canvas`)),Tn.width=e.width,Tn.height=e.height;let t=Tn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Tn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=St(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Cn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Cn(t[e]/255)*255):t[e]=Cn(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},er=0,tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(nr(r[t].image)):e.push(nr(r[t]))}else e=nr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function nr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?En.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var rr=0,ir=new V,ar=class e extends tn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=fu,i=fu,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rr++}),this.uuid=sn(),this.name=``,this.source=new tr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ir).x}get height(){return this.source.getSize(ir).y}get depth(){return this.source.getSize(ir).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cs:e.x-=Math.floor(e.x);break;case fu:e.x=e.x<0?0:1;break;case pu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case cs:e.y-=Math.floor(e.y);break;case fu:e.y=e.y<0?0:1;break;case pu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ar.DEFAULT_IMAGE=null,ar.DEFAULT_MAPPING=300,ar.DEFAULT_ANISOTROPY=1;var or=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=z(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this.w=z(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this.w=z(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sr=class extends tn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new or(0,0,e,t),this.scissorTest=!1,this.viewport=new or(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ar({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new tr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},cr=class extends sr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lr=class extends ar{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=fu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ar{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=fu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},dr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/fr.setFromMatrixColumn(e,0).length(),i=1/fr.setFromMatrixColumn(e,1).length(),a=1/fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mr,e,hr)}lookAt(e,t,n){let r=this.elements;return vr.subVectors(e,t),vr.lengthSq()===0&&(vr.z=1),vr.normalize(),gr.crossVectors(n,vr),gr.lengthSq()===0&&(Math.abs(n.z)===1?vr.x+=1e-4:vr.z+=1e-4,vr.normalize(),gr.crossVectors(n,vr)),gr.normalize(),_r.crossVectors(vr,gr),r[0]=gr.x,r[4]=_r.x,r[8]=vr.x,r[1]=gr.y,r[5]=_r.y,r[9]=vr.y,r[2]=gr.z,r[6]=_r.z,r[10]=vr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*O+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*ne,i[12]=a*w+o*ee+s*te+c*re,i[1]=l*x+u*T+d*O+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*ne,i[13]=l*w+u*ee+d*te+f*re,i[2]=p*x+m*T+h*O+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*ne,i[14]=p*w+m*ee+h*te+g*re,i[3]=_*x+v*T+y*O+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*ne,i[15]=_*w+v*ee+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=fr.set(r[0],r[1],r[2]).length(),o=fr.set(r[4],r[5],r[6]).length(),s=fr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),pr.copy(this);let c=1/a,l=1/o,u=1/s;return pr.elements[0]*=c,pr.elements[1]*=c,pr.elements[2]*=c,pr.elements[4]*=l,pr.elements[5]*=l,pr.elements[6]*=l,pr.elements[8]*=u,pr.elements[9]*=u,pr.elements[10]*=u,t.setFromRotationMatrix(pr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=xt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=xt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fr=new V,pr=new dr,mr=new V(0,0,0),hr=new V(1,1,1),gr=new V,_r=new V,vr=new V,yr=new dr,br=new hn,xr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(z(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-z(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(z(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-z(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(z(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-z(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return br.setFromEuler(this),this.setFromQuaternion(br,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xr.DEFAULT_ORDER=`XYZ`;var Sr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Cr=0,wr=new V,Tr=new hn,Er=new dr,ei=new V,ti=new V,ni=new V,ri=new hn,ii=new V(1,0,0),ai=new V(0,1,0),oi=new V(0,0,1),si={type:`added`},ci={type:`removed`},li={type:`childadded`,child:null},ui={type:`childremoved`,child:null},di=!0,fi=!0,pi=class e extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cr++}),this.uuid=sn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new xr,r=new hn,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new dr},normalMatrix:{value:new vn}}),this.matrix=new dr,this.matrixWorld=new dr,this.matrixAutoUpdate=di,this.matrixWorldAutoUpdate=fi,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(ii,e)}rotateY(e){return this.rotateOnAxis(ai,e)}rotateZ(e){return this.rotateOnAxis(oi,e)}translateOnAxis(e,t){return wr.copy(e).applyQuaternion(this.quaternion),this.position.add(wr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ii,e)}translateY(e){return this.translateOnAxis(ai,e)}translateZ(e){return this.translateOnAxis(oi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Er.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ei.copy(e):ei.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ti.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Er.lookAt(ti,ei,this.up):Er.lookAt(ei,ti,this.up),this.quaternion.setFromRotationMatrix(Er),r&&(Er.extractRotation(r.matrixWorld),Tr.setFromRotationMatrix(Er),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?R(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Er.multiply(e.parent.matrixWorld)),e.applyMatrix4(Er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,e,ni),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,ri,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Et(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),di}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Et(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),di=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Et(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),fi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Et(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),fi=e}};pi.DEFAULT_UP=new V(0,1,0);var mi=class extends pi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},hi={type:`move`},gi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_i={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},vi={h:0,s:0,l:0},yi={h:0,s:0,l:0};function bi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var H=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Sn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Sn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Sn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Sn.workingColorSpace){if(e=cn(e,1),t=z(t,0,1),n=z(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=bi(i,r,e+1/3),this.g=bi(i,r,e),this.b=bi(i,r,e-1/3)}return Sn.colorSpaceToWorking(this,r),this}setStyle(e,t=ht){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let n=_i[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}copyLinearToSRGB(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return Sn.workingToColorSpace(xi.copy(this),e),Math.round(z(xi.r*255,0,255))*65536+Math.round(z(xi.g*255,0,255))*256+Math.round(z(xi.b*255,0,255))}getHexString(e=ht){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Sn.workingColorSpace){Sn.workingToColorSpace(xi.copy(this),t);let n=xi.r,r=xi.g,i=xi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Sn.workingColorSpace){return Sn.workingToColorSpace(xi.copy(this),t),e.r=xi.r,e.g=xi.g,e.b=xi.b,e}getStyle(e=ht){Sn.workingToColorSpace(xi.copy(this),e);let t=xi.r,n=xi.g,r=xi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(yi),vi.s===0&&(vi.h=yi.h),yi.s===0&&(yi.h=vi.h);let n=ln(vi.h,yi.h,t),r=ln(vi.s,yi.s,t),i=ln(vi.l,yi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xi=new H;H.NAMES=_i;var Si=class extends pi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xr,this.environmentIntensity=1,this.environmentRotation=new xr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ci=new V,wi=new V,Ti=new V,Ei=new V,ea=new V,ta=new V,na=new V,ra=new V,ia=new V,aa=new V,oa=new or,sa=new or,ca=new or,la=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ci.subVectors(e,t),r.cross(Ci);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ci.subVectors(r,t),wi.subVectors(n,t),Ti.subVectors(e,t);let a=Ci.dot(Ci),o=Ci.dot(wi),s=Ci.dot(Ti),c=wi.dot(wi),l=wi.dot(Ti),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ei)!==null&&Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ei)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ei.x),s.addScaledVector(a,Ei.y),s.addScaledVector(o,Ei.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return oa.setScalar(0),sa.setScalar(0),ca.setScalar(0),oa.fromBufferAttribute(e,t),sa.fromBufferAttribute(e,n),ca.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(oa,i.x),a.addScaledVector(sa,i.y),a.addScaledVector(ca,i.z),a}static isFrontFacing(e,t,n,r){return Ci.subVectors(n,t),wi.subVectors(e,t),Ci.cross(wi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Ci.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ea.subVectors(r,n),ta.subVectors(i,n),ra.subVectors(e,n);let s=ea.dot(ra),c=ta.dot(ra);if(s<=0&&c<=0)return t.copy(n);ia.subVectors(e,r);let l=ea.dot(ia),u=ta.dot(ia);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ea,a);aa.subVectors(e,i);let f=ea.dot(aa),p=ta.dot(aa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ta,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return na.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(na,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ea,a).addScaledVector(ta,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ua=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,fa):fa.fromBufferAttribute(r,t),fa.applyMatrix4(e.matrixWorld),this.expandByPoint(fa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,fa),fa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ba),xa.subVectors(this.max,ba),ma.subVectors(e.a,ba),ha.subVectors(e.b,ba),ga.subVectors(e.c,ba),!Ta(wa,ma,ha,ga,xa)))return!1;_a.subVectors(ha,ma),va.subVectors(ga,ha),ya.subVectors(ma,ga);let t=[0,-_a.z,_a.y,0,-va.z,va.y,0,-ya.z,ya.y,_a.z,0,-_a.x,va.z,0,-va.x,ya.z,0,-ya.x,-_a.y,_a.x,0,-va.y,va.x,0,-ya.y,ya.x,0];return Ta(t,ma,ha,ga,xa)?(Sa.crossVectors(_a,va),t=[Sa.x,Sa.y,Sa.z],Ta(t,ma,ha,ga,xa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(da)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},da=[new V,new V,new V,new V,new V,new V,new V,new V],fa=new V,pa=new ua,ma=new V,ha=new V,ga=new V,_a=new V,va=new V,ya=new V,ba=new V,xa=new V,Sa=new V,Ca=new V,wa=[1,0,0,0,1,0,0,0,1];function Ta(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ca.fromArray(e,a);let o=i.x*Math.abs(Ca.x)+i.y*Math.abs(Ca.y)+i.z*Math.abs(Ca.z),s=t.dot(Ca),c=n.dot(Ca),l=r.dot(Ca);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ea=new V,eo=new B,to=0,no=class extends tn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:to++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=yt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:dn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXY(t,eo.x,eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix4(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyNormalMatrix(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.transformDirection(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.array):Math.round(e*t)}},ro=class extends no{constructor(e,t,n){super(new Uint16Array(e),t,n)}},io=class extends no{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ao=class extends no{constructor(e,t,n){super(new Float32Array(e),t,n)}},oo=new ua,so=new V,co=new V,lo=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?oo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;so.subVectors(e,this.center);let t=so.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(so,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(so.copy(e.center).add(co)),this.expandByPoint(so.copy(e.center).sub(co)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},uo=0,fo=new dr,po=new pi,mo=new V,ho=new ua,go=new ua,_o=new V,vo=new V,yo=new V,bo=class e extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uo++}),this.uuid=sn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?io:ro)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new vn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fo.makeRotationFromQuaternion(e),this.applyMatrix4(fo),this}rotateX(e){return fo.makeRotationX(e),this.applyMatrix4(fo),this}rotateY(e){return fo.makeRotationY(e),this.applyMatrix4(fo),this}rotateZ(e){return fo.makeRotationZ(e),this.applyMatrix4(fo),this}translate(e,t,n){return fo.makeTranslation(e,t,n),this.applyMatrix4(fo),this}scale(e,t,n){return fo.makeScale(e,t,n),this.applyMatrix4(fo),this}lookAt(e){return po.lookAt(e),po.updateMatrix(),this.applyMatrix4(po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ao(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ua);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ho.setFromBufferAttribute(n),this.morphTargetsRelative?(vo.addVectors(this.boundingBox.min,ho.min),yo.addVectors(this.boundingBox.max,ho.max),this.boundingBox.expandByPoint(vo),this.boundingBox.expandByPoint(yo)):(this.boundingBox.expandByPoint(ho.min),this.boundingBox.expandByPoint(ho.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(ho.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];go.setFromBufferAttribute(n),this.morphTargetsRelative?(vo.addVectors(ho.min,go.min),yo.addVectors(ho.max,go.max),ho.expandByPoint(vo),ho.expandByPoint(yo)):(ho.expandByPoint(go.min),ho.expandByPoint(go.max))}ho.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_o.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_o));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_o.fromBufferAttribute(a,t),o&&(mo.fromBufferAttribute(e,t),_o.add(mo)),r=Math.max(r,n.distanceToSquared(_o))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new no(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new no(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_o.fromBufferAttribute(e,t),_o.normalize(),e.setXYZ(t,_o.x,_o.y,_o.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new no(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},xo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=yt,this.updateRanges=[],this.version=0,this.uuid=sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=So(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=So(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function So(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=sn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Co=new V,wo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:dn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix4(e),this.setXYZ(t,Co.x,Co.y,Co.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyNormalMatrix(e),this.setXYZ(t,Co.x,Co.y,Co.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.transformDirection(e),this.setXYZ(t,Co.x,Co.y,Co.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){wt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new no(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.data.array):Math.round(e*t)}},To=new V,Eo=new V,es=new vn,ts=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=To.subVectors(n,t).cross(Eo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(To),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||es.getNormalMatrix(e),r=this.coplanarPoint(To).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ns=0,rs=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ns++}),this.uuid=sn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vt,this.stencilZFail=vt,this.stencilZPass=vt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new H().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ts().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},is=new V,as=new V,os=new V,ss=new V,t=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){as.copy(e).add(t).multiplyScalar(.5),os.copy(t).sub(e).normalize(),ss.copy(this.origin).sub(as);let i=e.distanceTo(t)*.5,a=-this.direction.dot(os),o=ss.dot(this.direction),s=-ss.dot(os),c=ss.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(as).addScaledVector(os,d),f}intersectSphere(e,t){if(e.radius<0)return null;is.subVectors(e.center,this.origin);let n=is.dot(this.direction),r=is.dot(is)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,A=_,te=v):(S=l,C=c,T=f,E=d,ee=h,O=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,A=v,te=g):(S=s,C=l,T=u,E=f,ee=p,O=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,A=g,te=_):(S=c,C=s,T=d,E=u,ee=m,O=p,A=_,te=g)),w===0)return null;let M=S/w,ne=C/w,re=1/w,ie=T-M*D,N=E-ne*D,ae=ee-M*k,oe=O-ne*k,se=A-M*j,ce=te-ne*j,le=se*oe-ce*ae,ue=ie*ce-N*se,de=ae*N-oe*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=re*(le*D+ue*k+de*j);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ls=class extends rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},us=new dr,ds=new t,fs=new lo,ps=new V,ms=new V,hs=new V,gs=new V,_s=new V,vs=new V,ys=new V,bs=new B,xs=new B,Ss=new B,Cs=new or,ws=new or,Ts=new V,Es=new V,ec=class extends pi{constructor(e=new bo,t=new ls){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ws.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Cs.fromBufferAttribute(a[e],t),o?ws.addScaledVector(Cs,r):ws.addScaledVector(Cs.sub(n),r))}n.add(ws)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fs.copy(n.boundingSphere),fs.applyMatrix4(i),ds.copy(e.ray).recast(e.near),fs.containsPoint(ds.origin)===!1&&(ds.intersectSphere(fs,ps)===null||ds.origin.distanceToSquared(ps)>(e.far-e.near)**2)||(us.copy(i).invert(),ds.copy(e.ray).applyMatrix4(us),(n.boundingBox===null||ds.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=tc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=tc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=tc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=tc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function tc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ms),e.getVertexAttribute(`position`,c,hs),e.getVertexAttribute(`position`,l,gs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Es.copy(s),Es.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Es);return c<n.near||c>n.far?null:{distance:c,point:Es.clone(),object:e}}(e,t,n,r,ms,hs,gs,Ts);if(u){let t=new V;la.getBarycoord(Ts,ms,hs,gs,t),i&&(e.getVertexAttribute(`uv`,s,bs),e.getVertexAttribute(`uv`,c,xs),e.getVertexAttribute(`uv`,l,Ss),u.uv=new B().addScaledVector(bs,t.x).addScaledVector(xs,t.y).addScaledVector(Ss,t.z)),a&&(e.getVertexAttribute(`uv1`,s,bs),e.getVertexAttribute(`uv1`,c,xs),e.getVertexAttribute(`uv1`,l,Ss),u.uv1=new B().addScaledVector(bs,t.x).addScaledVector(xs,t.y).addScaledVector(Ss,t.z)),o&&(e.getVertexAttribute(`normal`,s,_s),e.getVertexAttribute(`normal`,c,vs),e.getVertexAttribute(`normal`,l,ys),u.normal=new V().addScaledVector(_s,t.x).addScaledVector(vs,t.y).addScaledVector(ys,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};la.getNormal(ms,hs,gs,n.normal),u.face=n,u.barycoord=t}return u}var nc=new or,rc=new or,ic=new or,ac=new or,oc=new or,sc=new V,cc=new lo,lc=new dr,uc=new t,dc=class extends ec{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=ur,this.bindMatrix=new dr,this.bindMatrixInverse=new dr,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ua),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,sc),this.boundingBox.expandByPoint(sc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new lo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,sc),this.boundingSphere.expandByPoint(sc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cc.copy(this.boundingSphere),cc.applyMatrix4(r),e.ray.intersectsSphere(cc)!==!1&&(lc.copy(r).invert(),uc.copy(e.ray).applyMatrix4(lc),this.boundingBox===null||uc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,uc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(oc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,oc),n.x=oc.x,n.y=oc.y,n.z=oc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new or,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():L(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;rc.fromBufferAttribute(r.attributes.skinIndex,e),ic.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(nc.copy(t),t.set(0,0,0,0)):(nc.set(t.x,t.y,t.z,1),t.set(0,0,0)),nc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=ic.getComponent(e);if(r!==0){let i=rc.getComponent(e);ac.copy(nc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(ac,r)}}return t.isVector4&&(t.w=nc.w),t.applyMatrix4(this.bindMatrixInverse)}},fc=class extends pi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},pc=class extends ar{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mc=new dr,hc=new dr,gc=class e{constructor(e=[],t=[]){this.uuid=sn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){L(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new dr)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new dr;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:hc;mc.multiplyMatrices(i,t[r]),mc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new pc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(L(`Skeleton: No bone found with UUID:`,r),i=new fc),this.bones.push(i),this.boneInverses.push(new dr().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},_c=class extends no{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vc=new dr,yc=new dr,bc=[],xc=new ua,Sc=new dr,Cc=new ec,wc=new lo,Tc=class extends ec{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _c(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Sc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ua),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vc),xc.copy(e.boundingBox).applyMatrix4(vc),this.boundingBox.union(xc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new lo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vc),wc.copy(e.boundingSphere).applyMatrix4(vc),this.boundingSphere.union(wc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Cc.geometry=this.geometry,Cc.material=this.material,Cc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wc.copy(this.boundingSphere),wc.applyMatrix4(n),e.ray.intersectsSphere(wc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,vc),yc.multiplyMatrices(n,vc),Cc.matrixWorld=yc,Cc.raycast(e,bc);for(let e=0,n=bc.length;e<n;e++){let n=bc[e];n.instanceId=i,n.object=this,t.push(n)}bc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _c(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new pc(new Float32Array(r*this.count),r,this.count,ee,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ec=new lo,el=new B(.5,.5),tl=new V,nl=class{constructor(e=new ts,t=new ts,n=new ts,r=new ts,i=new ts,a=new ts){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ec.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ec.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ec)}intersectsSprite(e){return Ec.center.set(0,0,0),Ec.radius=.7071067811865476+el.distanceTo(e.center),Ec.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ec)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(tl.x=r.normal.x>0?e.max.x:e.min.x,tl.y=r.normal.y>0?e.max.y:e.min.y,tl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(tl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rl=new dr,il=class e{constructor(){this.coordinateSystem=xt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];rl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new nl),n[e].setFromProjectionMatrix(rl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new nl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},al=class extends rs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ol=new V,sl=new V,cl=new dr,ll=new t,ul=new lo,dl=new V,fl=new V,pl=class extends pi{constructor(e=new bo,t=new al){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ol.fromBufferAttribute(t,e-1),sl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ol.distanceTo(sl);e.setAttribute(`lineDistance`,new ao(n,1))}else L(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(r),ul.radius+=i,e.ray.intersectsSphere(ul)===!1)return;cl.copy(r).invert(),ll.copy(e.ray).applyMatrix4(cl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ml(this,e,ll,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ml(this,e,ll,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ml(this,e,ll,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ml(this,e,ll,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ml(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ol.fromBufferAttribute(s,i),sl.fromBufferAttribute(s,a),n.distanceSqToSegment(ol,sl,dl,fl)>r)return;dl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(dl);if(!(c<t.near||c>t.far))return{distance:c,point:fl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var hl=new V,gl=new V,_l=class extends pl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)hl.fromBufferAttribute(t,e),gl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+hl.distanceTo(gl);e.setAttribute(`lineDistance`,new ao(n,1))}else L(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},vl=class extends pl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},yl=class extends rs{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bl=new dr,xl=new t,Sl=new lo,Cl=new V,wl=class extends pi{constructor(e=new bo,t=new yl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(r),Sl.radius+=i,e.ray.intersectsSphere(Sl)===!1)return;bl.copy(r).invert(),xl.copy(e.ray).applyMatrix4(bl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Cl.fromBufferAttribute(l,n),Tl(Cl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Cl.fromBufferAttribute(l,a),Tl(Cl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Tl(e,t,n,r,i,a,o){let s=xl.distanceSqToPoint(e);if(s<n){let n=new V;xl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var El=class extends ar{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},eu=class extends ar{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},tu=class extends ar{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},nu=class extends tu{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ru=class extends ar{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},iu=class e extends bo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ao(c,3)),this.setAttribute(`normal`,new ao(l,3)),this.setAttribute(`uv`,new ao(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},au=class e extends bo{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new V,g=new V;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new ao(o,3)),this.setAttribute(`normal`,new ao(s,3)),this.setAttribute(`uv`,new ao(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ou=class e extends bo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ao(a,3)),this.setAttribute(`normal`,new ao(o,3)),this.setAttribute(`uv`,new ao(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},su=class e extends bo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ao(u,3)),this.setAttribute(`normal`,new ao(d,3)),this.setAttribute(`uv`,new ao(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cu=class e extends su{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},lu=class e extends bo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new ao(i,3)),this.setAttribute(`normal`,new ao(i.slice(),3)),this.setAttribute(`uv`,new ao(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},uu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new B:new V);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new dr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(z(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(z(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},du=class extends uu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends du{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var mu=new V,hu=new V,gu=new r,_u=new r,vu=new r,yu=class extends uu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(hu.subVectors(n[0],n[1]).add(n[0]),s=hu);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(mu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=mu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),gu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),_u.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),vu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(gu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),_u.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),vu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(gu.calc(o),_u.calc(o),vu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function xu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function Su(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var Cu=class extends uu{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Su(e,n.x,r.x,i.x,a.x),Su(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wu=class extends uu{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Su(e,n.x,r.x,i.x,a.x),Su(e,n.y,r.y,i.y,a.y),Su(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tu=class extends uu{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eu=class extends uu{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ed=class extends uu{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2;return t.set(xu(e,n.x,r.x,i.x),xu(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},td=class extends uu{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(xu(e,n.x,r.x,i.x),xu(e,n.y,r.y,i.y),xu(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nd=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:yu,CubicBezierCurve:Cu,CubicBezierCurve3:wu,EllipseCurve:du,LineCurve:Tu,LineCurve3:Eu,QuadraticBezierCurve:ed,QuadraticBezierCurve3:td,SplineCurve:class extends uu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(bu(a,o.x,s.x,c.x,l.x),bu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}}}),rd=class e extends lu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},id=class e extends bo{constructor(e=[new B(0,-.5),new B(.5,0),new B(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=z(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new V,d=new B,f=new V,p=new V,m=new V,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new ao(a,3)),this.setAttribute(`uv`,new ao(o,2)),this.setAttribute(`normal`,new ao(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ad=class e extends lu{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},od=class e extends bo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ao(p,3)),this.setAttribute(`normal`,new ao(m,3)),this.setAttribute(`uv`,new ao(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},sd=class e extends bo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new ao(s,3)),this.setAttribute(`normal`,new ao(c,3)),this.setAttribute(`uv`,new ao(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},cd=class e extends bo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ao(p,3)),this.setAttribute(`normal`,new ao(m,3)),this.setAttribute(`uv`,new ao(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ld=class e extends lu{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ud=class e extends bo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ao(c,3)),this.setAttribute(`normal`,new ao(l,3)),this.setAttribute(`uv`,new ao(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},dd=class e extends bo{constructor(e=new td(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,s=new V,c=new B,l=new V,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new ao(u,3)),this.setAttribute(`normal`,new ao(d,3)),this.setAttribute(`uv`,new ao(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new nd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function fd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(md(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(md(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function pd(e){let t={};for(let n=0;n<e.length;n++){let r=fd(e[n]);for(let e in r)t[e]=r[e]}return t}function md(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function hd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Sn.workingColorSpace}var gd={clone:fd,merge:pd},_d=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yd=class extends rs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_d,this.fragmentShader=vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fd(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new H().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new or().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new vn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new dr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bd=class extends yd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},xd=class extends rs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new H(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sd=class extends xd{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new B(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new H(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new H(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new H(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return z(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Et(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Et(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Cd=class extends rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=mt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wd=class extends rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Td(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ed(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function ef(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function tf(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var nf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},rf=class extends nf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dt,endingEnd:dt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ft:i=e,o=2*t-n;break;case pt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ft:a=e,s=2*n-t;break;case pt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},af=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},of=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},sf=class extends nf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=uf(n,t,g,y,r);i[p]=cf(x,o,_,b,m)}return i}};function cf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function lf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function uf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=cf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=lf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var df=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Td(t,this.TimeBufferType),this.values=Td(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Td(e.times,Array),values:Td(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ed(e.settings)&&(n.settings={inTangents:Td(e.settings.inTangents,Array),outTangents:Td(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new of(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new af(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ct:t=this.InterpolantFactoryMethodDiscrete;break;case lt:t=this.InterpolantFactoryMethodLinear;break;case ut:t=this.InterpolantFactoryMethodSmooth;break;case P:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ct;case this.InterpolantFactoryMethodLinear:return lt;case this.InterpolantFactoryMethodSmooth:return ut;case this.InterpolantFactoryMethodBezier:return P}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ed(this.settings)&&(ff(this.settings.inTangents,e),ff(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ed(this.settings)&&(pf(this.settings.inTangents,e),pf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ut,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ed(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ff(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function pf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}df.prototype.ValueTypeName=``,df.prototype.TimeBufferType=Float32Array,df.prototype.ValueBufferType=Float32Array,df.prototype.DefaultInterpolation=lt;var mf=class extends df{constructor(e,t,n){super(e,t,n)}};mf.prototype.ValueTypeName=`bool`,mf.prototype.ValueBufferType=Array,mf.prototype.DefaultInterpolation=ct,mf.prototype.InterpolantFactoryMethodLinear=void 0,mf.prototype.InterpolantFactoryMethodSmooth=void 0;var hf=class extends df{constructor(e,t,n,r){super(e,t,n,r)}};hf.prototype.ValueTypeName=`color`;var gf=class extends df{constructor(e,t,n,r){super(e,t,n,r)}};gf.prototype.ValueTypeName=`number`;var _f=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)hn.slerpFlat(i,0,a,c-o,a,c,s);return i}},vf=class extends df{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new _f(this.times,this.values,this.getValueSize(),e)}};vf.prototype.ValueTypeName=`quaternion`,vf.prototype.InterpolantFactoryMethodSmooth=void 0;var yf=class extends df{constructor(e,t,n){super(e,t,n)}};yf.prototype.ValueTypeName=`string`,yf.prototype.ValueBufferType=Array,yf.prototype.DefaultInterpolation=ct,yf.prototype.InterpolantFactoryMethodLinear=void 0,yf.prototype.InterpolantFactoryMethodSmooth=void 0;var bf=class extends df{constructor(e,t,n,r){super(e,t,n,r)}};bf.prototype.ValueTypeName=`vector`;var xf=class{constructor(e=``,t=-1,n=[],r=F){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=sn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(Sf(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(df.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=ef(o);o=tf(o,1,c),s=tf(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new gf(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Sf(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return gf;case`vector`:case`vector2`:case`vector3`:case`vector4`:return bf;case`color`:return hf;case`quaternion`:return vf;case`bool`:case`boolean`:return mf;case`string`:return yf}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),Ed(e.settings)&&(n.settings={inTangents:Td(e.settings.inTangents,Float32Array),outTangents:Td(e.settings.outTangents,Float32Array)}),n}var Cf={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(wf(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!wf(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function wf(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Tf=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Ef=class{constructor(e){this.manager=e===void 0?Tf:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ef.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var ep={},tp=class extends Error{constructor(e,t){super(e),this.response=t}},np=class extends Ef{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Cf.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(ep[e]!==void 0){ep[e].push({onLoad:t,onProgress:n,onError:r});return}ep[e]=[],ep[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&L(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=ep[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new tp(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{Cf.add(`file:${e}`,t);let n=ep[e];delete ep[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=ep[e];if(n===void 0)throw this.manager.itemError(e),t;delete ep[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},rp=new WeakMap,ip=class extends Ef{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Cf.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=rp.get(a);e===void 0&&(e=[],rp.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=St(`img`);function s(){l(),t&&t(this);let n=rp.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}rp.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Cf.remove(`image:${e}`);let n=rp.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}rp.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Cf.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},ap=class extends Ef{constructor(e){super(e)}load(e,t,n,r){let i=new ar,a=new ip(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},op=class extends pi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new H(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},sp=new dr,cp=new V,lp=new V,up=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new dr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nl,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new or(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;cp.setFromMatrixPosition(e.matrixWorld),t.position.copy(cp),lp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){sp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(sp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},dp=new V,fp=new hn,pp=new V,mp=class extends pi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new dr,this.projectionMatrix=new dr,this.projectionMatrixInverse=new dr,this.coordinateSystem=xt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(dp,fp,pp),pp.x===1&&pp.y===1&&pp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dp,fp,pp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(dp,fp,pp),pp.x===1&&pp.y===1&&pp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dp,fp,pp.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},hp=new V,gp=new B,_p=new B,vp=class extends mp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=on*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(an*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return on*2*Math.atan(Math.tan(an*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hp.x,hp.y).multiplyScalar(-e/hp.z),hp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hp.x,hp.y).multiplyScalar(-e/hp.z)}getViewSize(e,t){return this.getViewBounds(e,gp,_p),t.subVectors(_p,gp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(an*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yp=class extends up{constructor(){super(new vp(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=on*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},bp=class extends op{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.target=new pi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new yp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},xp=class extends up{constructor(){super(new vp(90,1,.5,500)),this.isPointLightShadow=!0}},Sp=class extends op{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new xp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Cp=class extends mp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wp=class extends up{constructor(){super(new Cp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tp=class extends op{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.target=new pi,this.shadow=new wp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ep=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},em=class extends bo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},tm=new WeakMap,nm=class extends Ef{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&L(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&L(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Cf.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{tm.has(a)===!0?(r&&r(tm.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return Cf.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),tm.set(s,t),Cf.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});Cf.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},rm=-90,im=1,am=class extends pi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vp(rm,im,e,t);r.layers=this.layers,this.add(r);let i=new vp(rm,im,e,t);i.layers=this.layers,this.add(i);let a=new vp(rm,im,e,t);a.layers=this.layers,this.add(a);let o=new vp(rm,im,e,t);o.layers=this.layers,this.add(o);let s=new vp(rm,im,e,t);s.layers=this.layers,this.add(s);let c=new vp(rm,im,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},om=class extends vp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},sm=RegExp(`[\\[\\]\\.:\\/]`,`g`),cm=`[^\\[\\]\\.:\\/]`,lm=`((?:WC+[\\/:])*)`.replace(`WC`,cm),um=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,cm),dm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,cm),fm=RegExp(`^`+lm+`([^\\[\\]:\\/]+)?`+um+dm+`$`),pm=[`material`,`materials`,`bones`,`map`],mm=[`__proto__`,`constructor`,`prototype`],hm=class{constructor(e,t,n){let r=n||gm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(sm,``)}static parseTrackName(e){let t=fm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);pm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(mm.includes(r)||mm.includes(n.objectIndex)||mm.includes(i)||mm.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function _m(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case ee:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ne:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case N:case oe:return Math.max(e,16)*Math.max(t,8)/4;case ie:case ae:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case fe:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case tt:case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}gm.Composite=hm,gm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},gm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},gm.prototype.GetterByBindingType=[gm.prototype._getValue_direct,gm.prototype._getValue_array,gm.prototype._getValue_arrayElement,gm.prototype._getValue_toArray],gm.prototype.SetterByBindingTypeAndVersioning=[[gm.prototype._setValue_direct,gm.prototype._setValue_direct_setNeedsUpdate,gm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gm.prototype._setValue_array,gm.prototype._setValue_array_setNeedsUpdate,gm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gm.prototype._setValue_arrayElement,gm.prototype._setValue_arrayElement_setNeedsUpdate,gm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gm.prototype._setValue_fromArray,gm.prototype._setValue_fromArray_setNeedsUpdate,gm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function vm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ym(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var bm={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},xm=class extends cr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new El(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new iu(5,5,5),i=new yd({name:`CubemapFromEquirect`,uniforms:fd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ec(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new am(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Sm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new am(1,10,null),this._boxMesh=new ec(new iu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Em(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Em(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cm(e,t,n){return new xm(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:I,depthBuffer:n})}function wm(e,t,n){return new yd({name:e,uniforms:t,vertexShader:bm.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Tm(e){return wm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Em(e){return wm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var eh=256,th=256,nh=512,rh=class{constructor(e){this._cubeMapGenerator=new Sm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(un(6/i),16),eh),o=Math.min(2*a,th),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Cm(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=wm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(un(n),th),nh);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cm(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},U={common:{diffuse:{value:new H(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new vn},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vn}},envmap:{envMap:{value:null},envMapRotation:{value:new vn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vn},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new H(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0},uvTransform:{value:new vn}},sprite:{diffuse:{value:new H(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vn},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0}}},ih={basic:{uniforms:pd([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:bm.meshbasic_vert,fragmentShader:bm.meshbasic_frag},lambert:{uniforms:pd([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:bm.meshlambert_vert,fragmentShader:bm.meshlambert_frag},phong:{uniforms:pd([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bm.meshphong_vert,fragmentShader:bm.meshphong_frag},standard:{uniforms:pd([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bm.meshphysical_vert,fragmentShader:bm.meshphysical_frag},toon:{uniforms:pd([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new H(0)}}]),vertexShader:bm.meshtoon_vert,fragmentShader:bm.meshtoon_frag},matcap:{uniforms:pd([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:bm.meshmatcap_vert,fragmentShader:bm.meshmatcap_frag},points:{uniforms:pd([U.points,U.fog]),vertexShader:bm.points_vert,fragmentShader:bm.points_frag},dashed:{uniforms:pd([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bm.linedashed_vert,fragmentShader:bm.linedashed_frag},depth:{uniforms:pd([U.common,U.displacementmap]),vertexShader:bm.depth_vert,fragmentShader:bm.depth_frag},normal:{uniforms:pd([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:bm.meshnormal_vert,fragmentShader:bm.meshnormal_frag},sprite:{uniforms:pd([U.sprite,U.fog]),vertexShader:bm.sprite_vert,fragmentShader:bm.sprite_frag},background:{uniforms:{uvTransform:{value:new vn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bm.background_vert,fragmentShader:bm.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vn}},vertexShader:bm.backgroundCube_vert,fragmentShader:bm.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bm.cube_vert,fragmentShader:bm.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bm.equirect_vert,fragmentShader:bm.equirect_frag},distance:{uniforms:pd([U.common,U.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bm.distance_vert,fragmentShader:bm.distance_frag},shadow:{uniforms:pd([U.lights,U.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:bm.shadow_vert,fragmentShader:bm.shadow_frag}};ih.physical={uniforms:pd([ih.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vn},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vn},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vn},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vn},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vn},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vn}}]),vertexShader:bm.meshphysical_vert,fragmentShader:bm.meshphysical_frag};var ah={r:0,b:0,g:0},oh=new dr,sh=new vn;sh.set(-1,0,0,0,1,0,0,0,1);function ch(e,t,n,r,i,a){let o=new H(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new rh(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(ah,hd(e)),n.buffers.color.setClear(ah.r,ah.g,ah.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ec(new iu(1,1,1),new yd({name:`BackgroundCubeMaterial`,uniforms:fd(ih.backgroundCube.uniforms),vertexShader:ih.backgroundCube.vertexShader,fragmentShader:ih.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(oh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(sh),l.material.toneMapped=Sn.getTransfer(i.colorSpace)!==_t,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ec(new od(2,2),new yd({name:`BackgroundMaterial`,uniforms:fd(ih.background.uniforms),vertexShader:ih.background.vertexShader,fragmentShader:ih.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Sn.getTransfer(i.colorSpace)!==_t,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function lh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function uh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function dh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function fh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ts,s=new vn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ph=256,mh=3,hh=20,gh=256,_h=16,vh=3,yh=new V,bh=new H,xh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=yh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(bh));let h=new am(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ph,un(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ph:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Cm(e,!1,!1),n=Math.log2(e)-mh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cm(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=wm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=wm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_h}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/_h);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-vh)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(gh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hh}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Sh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new xh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new xh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new xm(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Ch(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function wh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?io:ro)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Th(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Eh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function eg(e,t,n){let r=new WeakMap,i=new or;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new lr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function tg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ng={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function rg(e,t,n,r,i,a){let o=new cr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new bo;u.setAttribute(`position`,new ao([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ao([0,2,0,0,2,0],2));let d=new bd({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ec(u,d),p=new Cp(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new cr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new cr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new tu(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Sn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ng[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var ig=new ar,ag=new tu(1,1),og=new nu(1),sg=new lr,cg=new e,lg=new El,ug=[],dg=[],fg=new Float32Array(16),pg=new Float32Array(9),mg=new Float32Array(4);function hg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ug[i];if(a===void 0&&(a=new Float32Array(i),ug[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function gg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function _g(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function vg(e,t){let n=dg[t];n===void 0&&(n=new Int32Array(t),dg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function yg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function bg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gg(n,t))return;e.uniform2fv(this.addr,t),_g(n,t)}}function xg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(gg(n,t))return;e.uniform3fv(this.addr,t),_g(n,t)}}function Sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gg(n,t))return;e.uniform4fv(this.addr,t),_g(n,t)}}function Cg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),_g(n,t)}else{if(gg(n,r))return;mg.set(r),e.uniformMatrix2fv(this.addr,!1,mg),_g(n,r)}}function wg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),_g(n,t)}else{if(gg(n,r))return;pg.set(r),e.uniformMatrix3fv(this.addr,!1,pg),_g(n,r)}}function Tg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),_g(n,t)}else{if(gg(n,r))return;fg.set(r),e.uniformMatrix4fv(this.addr,!1,fg),_g(n,r)}}function Eg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function e_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gg(n,t))return;e.uniform2iv(this.addr,t),_g(n,t)}}function t_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gg(n,t))return;e.uniform3iv(this.addr,t),_g(n,t)}}function n_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gg(n,t))return;e.uniform4iv(this.addr,t),_g(n,t)}}function r_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function i_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gg(n,t))return;e.uniform2uiv(this.addr,t),_g(n,t)}}function a_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gg(n,t))return;e.uniform3uiv(this.addr,t),_g(n,t)}}function o_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gg(n,t))return;e.uniform4uiv(this.addr,t),_g(n,t)}}function s_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function c_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?s_(ag):ig,n.setTexture2D(t||a,i)}function l_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||cg,i)}function u_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?s_(og):lg,n.setTextureCube(t||a,i)}function d_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||sg,i)}function f_(e,t){e.uniform1fv(this.addr,t)}function p_(e,t){let n=hg(t,this.size,2);e.uniform2fv(this.addr,n)}function m_(e,t){let n=hg(t,this.size,3);e.uniform3fv(this.addr,n)}function h_(e,t){let n=hg(t,this.size,4);e.uniform4fv(this.addr,n)}function g_(e,t){let n=hg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function __(e,t){let n=hg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function v_(e,t){let n=hg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function y_(e,t){e.uniform1iv(this.addr,t)}function b_(e,t){e.uniform2iv(this.addr,t)}function x_(e,t){e.uniform3iv(this.addr,t)}function S_(e,t){e.uniform4iv(this.addr,t)}function C_(e,t){e.uniform1uiv(this.addr,t)}function w_(e,t){e.uniform2uiv(this.addr,t)}function T_(e,t){e.uniform3uiv(this.addr,t)}function E_(e,t){e.uniform4uiv(this.addr,t)}function e1(e,t,n){let r=this.cache,i=t.length,a=vg(n,i),o;gg(r,a)||(e.uniform1iv(this.addr,a),_g(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?s_(ag):ig;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function t1(e,t,n){let r=this.cache,i=t.length,a=vg(n,i);gg(r,a)||(e.uniform1iv(this.addr,a),_g(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||cg,a[e])}function n1(e,t,n){let r=this.cache,i=t.length,a=vg(n,i),o;gg(r,a)||(e.uniform1iv(this.addr,a),_g(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?s_(og):lg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function r1(e,t,n){let r=this.cache,i=t.length,a=vg(n,i);gg(r,a)||(e.uniform1iv(this.addr,a),_g(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||sg,a[e])}var i1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return yg;case 35664:return bg;case 35665:return xg;case 35666:return Sg;case 35674:return Cg;case 35675:return wg;case 35676:return Tg;case 5124:case 35670:return Eg;case 35667:case 35671:return e_;case 35668:case 35672:return t_;case 35669:case 35673:return n_;case 5125:return r_;case 36294:return i_;case 36295:return a_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return d_}}(t.type)}},a1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return f_;case 35664:return p_;case 35665:return m_;case 35666:return h_;case 35674:return g_;case 35675:return __;case 35676:return v_;case 5124:case 35670:return y_;case 35667:case 35671:return b_;case 35668:case 35672:return x_;case 35669:case 35673:return S_;case 5125:return C_;case 36294:return w_;case 36295:return T_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return r1}}(t.type)}},o1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},s1=/(\w+)(\])?(\[|\.)?/g;function c1(e,t){e.seq.push(t),e.map[t.id]=t}function l1(e,t,n){let r=e.name,i=r.length;for(s1.lastIndex=0;;){let a=s1.exec(r),o=s1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){c1(n,l===void 0?new i1(s,e,t):new a1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new o1(s),c1(n,e)),n=e}}}var u1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);l1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function d1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var f1=37297,p1=0,m1=new vn;function h1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var g1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},_1=new V;function v1(e){return e!==``}function y1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function b1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var x1=/^[ \t]*#include +<([\w\d./]+)>/gm;function S1(e){return e.replace(x1,C1)}function C1(e,t){let n=bm[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return S1(n)}var w1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function T1(e){return e.replace(w1,E1)}function E1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function e0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var t0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},n0={302:`ENVMAP_MODE_REFRACTION`},r0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function i0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return t0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:n0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:r0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(v1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(v1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(v1).join(`
`)).length>0&&(g+=`
`)):(h=[e0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(v1).join(`
`),g=[e0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:bm.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=g1[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,bm.colorspace_pars_fragment,function(e,t){let n=function(e){Sn._getMatrix(m1,Sn.workingColorSpace,e);let t=`mat3( ${m1.elements.map(e=>e.toFixed(4))} )`;switch(Sn.getTransfer(e)){case gt:return[t,`LinearTransferOETF`];case _t:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Sn.getLuminanceCoefficients(_1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${_1.x.toFixed(4)}, ${_1.y.toFixed(4)}, ${_1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(v1).join(`
`)),o=S1(o),o=y1(o,n),o=b1(o,n),s=S1(s),s=y1(s,n),s=b1(s,n),o=T1(o),s=T1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=d1(i,i.VERTEX_SHADER,v),x=d1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=h1(i,b,`vertex`),n=h1(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new u1(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,f1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=p1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var a0=0,o0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new s0(e),t.set(e,n)),n}},s0=class{constructor(e){this.id=a0++,this.code=e,this.usedTimes=0}};function c0(e,t,n,r,i,a){let o=new Sr,s=new o0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=ih[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,N=ie&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,lt=!!i.alphaMap,ut=i.alphaTest>0,P=!!i.alphaHash,dt=!!i.extensions,ft=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ft=e.toneMapping);let pt=N?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,F={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Sn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:N,envMapMaxLod:N?pt.length-1:null,envMapSize:N?pt[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:P,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:lt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||lt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&Sn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&Sn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return F.vertexUv1s=c.has(1),F.vertexUv2s=c.has(2),F.vertexUv3s=c.has(3),c.clear(),F},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ih[t];n=gd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new i0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function l0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function u0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function d0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function f0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||u0),r.length>1&&r.sort(t||d0),i.length>1&&i.sort(t||d0)}}}function p0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new f0,e.set(t,[i])):n>=r.length?(i=new f0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function m0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new H};break;case`SpotLight`:n={position:new V,direction:new V,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var h0=0;function g0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function _0(e){let t=new m0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new dr,o=new dr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(g0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=h0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function v0(e){let t=new _0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function y0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new v0(e),t.set(n,[a])):r>=i.length?(a=new v0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var b0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,S0=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],C0=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],w0=new dr,T0=new V,E0=new V;function ev(e,t,n){let r=new nl,a=new B,o=new B,c=new or,l=new Cd,u=new wd,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new yd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:b0,fragmentShader:x0}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new bo;y.setAttribute(`position`,new no(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ec(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){L(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new cr(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new tu(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new xm(a.x),p.map.depthTexture=new nu(a.x,h)):(p.map=new cr(a.x,a.y),p.map.depthTexture=new tu(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),T0.setFromMatrixPosition(d.matrixWorld),e.position.copy(T0),E0.copy(e.position),E0.add(S0[t]),e.up.copy(C0[t]),e.lookAt(E0),e.updateMatrixWorld(),n.makeTranslation(-T0.x,-T0.y,-T0.z),w0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(w0,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new cr(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function tv(e,t){let n=new function(){let t=!1,n=new or,r=null,i=new or(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=en[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new or().fromArray(ne),N=new or().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+O-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,ie.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function nv(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new B,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):St(`canvas`)}function w(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?gt:Sn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function j(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function M(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,M),j(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function ie(t){t.removeEventListener(`dispose`,ne),j(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let ae=0;function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=fe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=Sn.getPrimaries(Sn.workingColorSpace),r=i.colorSpace===``?null:Sn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Se(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),C;if(de(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[cs]:e.REPEAT,[fu]:e.CLAMP_TO_EDGE,[pu]:e.MIRRORED_REPEAT},le={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&Et(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),te(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=fe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=Sn.getPrimaries(Sn.workingColorSpace),r=i.colorSpace===``?null:Sn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=Se(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);de(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=_m(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=_m(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=Ce(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=Ce(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function he(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=O(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,be(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);xe(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):oe(i.depthTexture,0);let l=s.__webglTexture,u=be(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(u.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Sn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=ae;return e>=u.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ne),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&xe(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),de(l,o),he(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}b.clear(),_.clear()}}function rv(e,t){return{convert:function(n,r=``){let i,a=Sn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,av=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ov=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ru(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yd({vertexShader:iv,fragmentShader:av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ec(new od(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sv=class extends tn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new ov,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new B,O=null,k=null,A=new vp;A.viewport=new or;let te=new vp;te.viewport=new or;let j=[A,te],M=new om,ne=null,re=null;function ie(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,re=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new gi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new gi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new gi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new cr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new tu(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new cr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=A.near=t,M.far=te.far=A.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=on*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let se=null,ce=new vm;ce.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new vp,o.layers.enable(n),o.viewport=new or,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ru,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},cv=new dr,lv=new vn;lv.set(-1,0,0,0,1,0,0,0,1);function uv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(cv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(lv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,hd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function dv(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var fv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pv=null,mv=class{constructor(e={}){let{canvas:t=function(){let e=St(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,A,O]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},j=null,M=null,ne=[],re=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ae=!1,oe=null,se=null,ce=null,le=null;this._outputColorSpace=ht;let ue=0,de=0,fe=null,pe=-1,me=null,he=new or,ge=new or,_e=null,ve=new H(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new or(0,0,be,xe),Ee=new or(0,0,be,xe),et=!1,tt=new nl,nt=new il,rt=!1,it=!1,at=new dr,ot=new V,st=new or,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return fe===null?Se:1}let P=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,F,mt,I,gt,_t,vt,yt,bt,Ct,Tt,Et,en,tn,nn,rn,an,on,sn,z,cn,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,fn,!1),t.addEventListener(`webglcontextrestored`,pn,!1),t.addEventListener(`webglcontextcreationerror`,mn,!1),P===null){let t=`webgl2`;if((P=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}un()}catch(e){throw t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),R(`WebGLRenderer: `+e.message),e}function un(){ft=new Ch(P),ft.init(),z=new rv(P,ft),pt=new dh(P,ft,e,z),F=new tv(P,ft),pt.reversedDepthBuffer&&g&&F.buffers.depth.setReversed(!0),se=P.createFramebuffer(),ce=P.createFramebuffer(),le=P.createFramebuffer(),mt=new Eh(P),I=new l0,gt=new nv(P,ft,F,I,pt,z,mt),_t=new Sh(N),vt=new ym(P),cn=new lh(P,vt),yt=new wh(P,vt,mt,cn),bt=new tg(P,yt,vt,cn,mt),an=new eg(P,pt,gt),tn=new fh(I),Ct=new c0(N,_t,ft,pt,cn,tn),Tt=new uv(N,I),Et=new p0,en=new y0(ft),rn=new ch(N,_t,F,bt,S,c),nn=new ev(N,bt,pt),ln=new dv(P,mt,pt,F),on=new uh(P,ft,mt),sn=new Th(P,ft,mt),mt.programs=Ct.programs,N.capabilities=pt,N.extensions=ft,N.properties=I,N.renderLists=Et,N.shadowMap=nn,N.state=F,N.info=mt}C!==1009&&(ie=new rg(C,t.width,t.height,o,r,i));let dn=new sv(N,P);function fn(e){e.preventDefault(),wt(`WebGLRenderer: Context Lost.`),ae=!0}function pn(){wt(`WebGLRenderer: Context Restored.`),ae=!1;let e=mt.autoReset,t=nn.enabled,n=nn.autoUpdate,r=nn.needsUpdate,i=nn.type;un(),mt.autoReset=e,nn.enabled=t,nn.autoUpdate=n,nn.needsUpdate=r,nn.type=i}function mn(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function B(e){let t=e.target;t.removeEventListener(`dispose`,B),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){Ct.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Ct.releaseShaderCache(e)})(e),I.remove(e)}(t)}function hn(e,t,n,r){oe!==null&&e.isNodeMaterial&&oe.setObject(r,e),rt===!0&&tn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,er(e,t,r),e.side=0,e.needsUpdate=!0,er(e,t,r),e.side=2):er(e,t,r)}this.xr=dn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&e!==Se&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){dn.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),F.viewport(he.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),F.scissor(ge.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){F.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(rn.getClearColor())},this.setClearColor=function(){rn.setClearColor(...arguments)},this.getClearAlpha=function(){return rn.getClearAlpha()},this.setClearAlpha=function(){rn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=w.has(t)}if(e){let e=fe.texture.type,t=T.has(e),n=rn.getClearColor(),r=rn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferuiv(P.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,P.clearBufferiv(P.COLOR,0,D))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),oe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),ie!==null&&ie.dispose(),rn.dispose(),Et.dispose(),en.dispose(),gt.dispose(),I.dispose(),_t.dispose(),bt.dispose(),yt.dispose(),cn.dispose(),ln.dispose(),Ct.dispose(),dn.dispose(),dn.removeEventListener(`sessionstart`,_n),dn.removeEventListener(`sessionend`,vn),yn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ct),gt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=fe===null?N.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Sn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=_t.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(g=N.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=I.get(r),x=M.state.lights;if(rt===!0&&(it===!0||e!==me)){let t=e===me&&r.id===pe;tn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==tn.numPlanes||b.numIntersection!==tn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===En(M.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=er(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):er(r,t,i),oe&&r.isNodeMaterial&&oe.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(F.useProgram(w.program)&&(D=E=T=!0),r.id!==pe&&(pe=r.id,E=!0),T||me!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(P,`projectionMatrix`,e.projectionMatrix),O.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(P,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&O.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(P,`sunShadowMap`,x.state.sunShadowMap,gt),x.state.directionalShadowMap.length>0&&O.setValue(P,`directionalShadowMap`,x.state.directionalShadowMap,gt),x.state.spotShadowMap.length>0&&O.setValue(P,`spotShadowMap`,x.state.spotShadowMap,gt),x.state.pointShadowMap.length>0&&O.setValue(P,`pointShadowMap`,x.state.pointShadowMap,gt)),i.isSkinnedMesh){O.setOptional(P,i,`bindMatrix`),O.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(P,`boneTexture`,e.boneTexture,gt))}i.isBatchedMesh&&(O.setOptional(P,i,`batchingTexture`),O.setValue(P,`batchingTexture`,i._matricesTexture,gt),O.setOptional(P,i,`batchingIdTexture`),O.setValue(P,`batchingIdTexture`,i._indirectTexture,gt),O.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(P,`batchingColorTexture`,i._colorsTexture,gt));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&an.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(pv===null&&(pv=new pc(fv,16,16,k,_),pv.name=`DFG_LUT`,pv.minFilter=s,pv.magFilter=s,pv.wrapS=fu,pv.wrapT=fu,pv.generateMipmaps=!1,pv.needsUpdate=!0),pv)),E){if(O.setValue(P,`toneMappingExposure`,N.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&Tt.refreshFogUniforms(A,a),Tt.refreshMaterialUniforms(A,r,Se,xe,M.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}u1.upload(P,tr(b),A,gt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(u1.upload(P,tr(b),A,gt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(P,`center`,i.center),O.setValue(P,`modelViewMatrix`,i.modelViewMatrix),O.setValue(P,`normalMatrix`,i.normalMatrix),O.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,w),ln.bind(n,w)}}return w}(e,t,n,r,i);F.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=yt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;cn.setup(i,r,c,n,l);let g,v=on;if(l!==null&&(g=vt.get(l),(v=sn).setIndex(g)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ut()),v.setMode(P.LINES)):v.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ut()),i.isLineSegments?v.setMode(P.LINES):i.isLineLoop?v.setMode(P.LINE_LOOP):v.setMode(P.LINE_STRIP)}else i.isPoints?v.setMode(P.POINTS):i.isSprite&&v.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?vt.get(l).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),oe!==null&&oe.renderStart(e,t,n),M=en.get(n),M.init(t),re.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),oe!==null&&oe.updateLights(M.state.lightsArray),it=this.localClippingEnabled,(rt=tn.init(this.clippingPlanes,it))===!0&&tn.setGlobalState(this.clippingPlanes,t),oe!==null&&nn.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];hn(o,n,t,e),r.add(o)}else hn(i,n,t,e),r.add(i)}}),M=re.pop(),oe!==null&&oe.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gn=null;function _n(){yn.stop()}function vn(){yn.start()}let yn=new vm;function bn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=bt.update(e),a=e.material;a.visible&&j.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=bt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,st.z,s,t)}}else a.visible&&j.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),rt===!0&&tn.setGlobalState(N.clippingPlanes,n),r&&F.viewport(he.copy(r)),i.length>0&&wn(i,t,n),a.length>0&&wn(a,t,n),o.length>0&&wn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Cn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new cr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Sn.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ve),(ye=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),lt&&rn.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),rt===!0&&tn.setGlobalState(N.clippingPlanes,r),wn(e,n,r),gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,d),N.setClearColor(ve,ye),p!==void 0&&(r.viewport=p),N.toneMapping=f}function wn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tn(o,t,n,s,l,c)}}function Tn(e,t,n,r,i,a){oe!==null&&i.isNodeMaterial&&oe.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function En(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function er(e,t,n){t.isScene!==!0&&(t=ct);let r=I.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=Ct.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=Ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=_t.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,B),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return nr(e,s),d}else s.uniforms=Ct.getUniforms(e),oe!==null&&e.isNodeMaterial&&oe.build(e,n,s),e.onBeforeCompile(s,N),d=Ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=tn.uniform),nr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=En(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=u1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function nr(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function rr(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}yn.setAnimationLoop(function(e){gn&&gn(e)}),typeof self<`u`&&yn.setContext(self),this.setAnimationLoop=function(e){gn=e,dn.setAnimationLoop(e),e===null?yn.stop():yn.start()},dn.addEventListener(`sessionstart`,_n),dn.addEventListener(`sessionend`,vn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;oe!==null&&oe.renderStart(e,t);let n=dn.enabled===!0&&dn.isPresenting===!0,r=ie!==null&&(fe===null||n)&&ie.begin(N,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dn.enabled===!0&&dn.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(dn.cameraAutoUpdate===!0&&dn.updateCamera(t),t=dn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,fe),M=en.get(e,re.length),M.init(t),M.state.textureUnits=gt.getTextureUnits(),re.push(M),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,xt,t.reversedDepth),it=this.localClippingEnabled,rt=tn.init(this.clippingPlanes,it),j=Et.get(e,ne.length),j.init(),ne.push(j),this.info.render.frame++,dn.enabled===!0&&dn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&bn(e,t,-1/0,N.sortObjects)}bn(e,t,0,N.sortObjects),j.finish(),oe!==null&&oe.updateLights(M.state.lightsArray),N.sortObjects===!0&&j.sort(Ce,we),(lt=dn.enabled===!1||dn.isPresenting===!1||dn.hasDepthSensing()===!1)&&rn.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&tn.beginShadows();let i=M.state.shadowsArray;if(nn.render(i,e,t),rt===!0&&tn.endShadows(),(r&&ie.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Cn(n,r,e,i[t]);lt&&rn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(j,e,n,n.viewport)}}else r.length>0&&Cn(n,r,e,t),lt&&rn.render(e),xn(j,e,t)}fe!==null&&de===0&&(gt.updateMultisampleRenderTarget(fe),gt.updateRenderTargetMipmap(fe)),r&&ie.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),cn.resetDefaultState(),pe=-1,me=null,re.pop(),re.length>0?(M=re[re.length-1],gt.setTextureUnits(M.state.textureUnits),rt===!0&&tn.setGlobalState(N.clippingPlanes,M.state.camera)):M=null,ne.pop(),j=ne.length>0?ne[ne.length-1]:null,oe!==null&&oe.renderEnd()},this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,F.viewport(he),F.scissor(ge),F.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)gt.setupRenderTarget(e);else if(o.__hasExternalTextures)gt.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);gt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&gt.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).round(),ge.copy(Ee).multiplyScalar(Se).round(),_e=et;if(n!==0&&(r=se),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(he),F.scissor(ge),F.setScissorTest(_e),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}pe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=rr(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,z.convert(c),z.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=rr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,z.convert(u),z.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;gt.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=z.convert(t.format),_=z.convert(t.type),v;t.isData3DTexture?(gt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(gt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(gt.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,ce),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&gt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?gt.setTextureCube(e,0):e.isData3DTexture?gt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?gt.setTexture2DArray(e,0):gt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ue=0,de=0,fe=null,F.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return xt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Sn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Sn._getUnpackColorSpace()}},hv={solides:[{x0:-.65,x1:1.465,y0:0,y1:.8,z0:-1.8,z1:-1.67,yaw:0,k:`bois`},{x0:-.65,x1:-.62,y0:0,y1:.8,z0:-1.8,z1:-.8,yaw:0,k:`bois`},{x0:1.435,x1:1.475,y0:0,y1:.8,z0:-1.8,z1:-.8,yaw:0,k:`bois`},{x0:-.62,x1:1.465,y0:.16,y1:.47,z0:-1.8,z1:-.8,yaw:0,k:`tissu`},{x0:.875,x1:1.475,y0:.706,y1:.74,z0:-.785,z1:.8,yaw:0,k:`bois`},{x0:.875,x1:1.475,y0:0,y1:.72,z0:-.785,z1:-.753,yaw:0,k:`bois`},{x0:.875,x1:1.475,y0:0,y1:.72,z0:-.394,z1:-.36500000000000005,yaw:0,k:`bois`},{x0:1.4300000000000002,x1:1.475,y0:0,y1:.72,z0:-.785,z1:-.36500000000000005,yaw:0,k:`bois`},{x0:.875,x1:1.475,y0:0,y1:.052,z0:-.785,z1:-.36500000000000005,yaw:0,k:`bois`},{x0:.875,x1:.915,y0:.045,y1:.237,z0:-.785,z1:-.36500000000000005,yaw:0,k:`bois`},{x0:.875,x1:.915,y0:.237,y1:.348,z0:-.785,z1:-.655,yaw:0,k:`bois`},{x0:.875,x1:.915,y0:.237,y1:.348,z0:-.49500000000000005,z1:-.36500000000000005,yaw:0,k:`bois`},{x0:.875,x1:1.475,y0:.35,y1:.357,z0:-.785,z1:-.36500000000000005,yaw:0,k:`bois`},{x0:.875,x1:.915,y0:.349,y1:.4169999999999999,z0:-.785,z1:-.36500000000000005,yaw:0,k:`bois`},{x0:.875,x1:.915,y0:.4169999999999999,y1:.5279999999999999,z0:-.785,z1:-.655,yaw:0,k:`bois`},{x0:.875,x1:.915,y0:.4169999999999999,y1:.5279999999999999,z0:-.49500000000000005,z1:-.36500000000000005,yaw:0,k:`bois`},{x0:.875,x1:1.475,y0:.53,y1:.537,z0:-.785,z1:-.36500000000000005,yaw:0,k:`bois`},{x0:.875,x1:.915,y0:.529,y1:.5970000000000001,z0:-.785,z1:-.36500000000000005,yaw:0,k:`bois`},{x0:.875,x1:.915,y0:.5970000000000001,y1:.7080000000000001,z0:-.785,z1:-.655,yaw:0,k:`bois`},{x0:.875,x1:.915,y0:.5970000000000001,y1:.7080000000000001,z0:-.49500000000000005,z1:-.36500000000000005,yaw:0,k:`bois`},{x0:1.27,x1:1.4,y0:.052,y1:.177,z0:-.7450000000000001,z1:-.6250000000000001,yaw:.1,k:`carton`},{x0:1.24,x1:1.42,y0:.052,y1:.074,z0:-.525,z1:-.405,yaw:0,k:`carton`},{x0:.925,x1:.985,y0:.052,y1:.127,z0:-.6300000000000001,z1:-.52,yaw:0,k:`bois`},{x0:1.28,x1:1.4,y0:.357,y1:.412,z0:-.7400000000000001,z1:-.65,yaw:.12,k:`carton`},{x0:1.297,x1:1.363,y0:.357,y1:.39299999999999996,z0:-.49700000000000005,z1:-.43200000000000005,yaw:0,k:`plast`},{x0:1.225,x1:1.265,y0:.537,y1:.5870000000000001,z0:-.5750000000000001,z1:-.535,yaw:0,k:`metal`},{x0:1.1,x1:1.14,y0:.537,y1:.5870000000000001,z0:-.4800000000000001,z1:-.44000000000000006,yaw:0,k:`metal`},{x0:1.3,x1:1.42,y0:.537,y1:.549,z0:-.5150000000000001,z1:-.41500000000000004,yaw:0,k:`carton`},{x0:.915,x1:1.015,y0:.74,y1:.84,z0:-.765,z1:-.665,yaw:0,k:`tissu`},{x0:1.25,x1:1.32,y0:.74,y1:.77,z0:-.72,z1:-.58,yaw:.25,k:`plast`},{x0:.6,x1:.92,y0:0,y1:.115,z0:-1.62,z1:-1.34,yaw:.12,k:`carton`},{x0:-.42,x1:-.18,y0:0,y1:.1,z0:-1.3,z1:-1.08,yaw:-.2,k:`carton`},{x0:1.29,x1:1.335,y0:.85,y1:1.175,z0:-.05,z1:.49,yaw:0,k:`verre`},{x0:1.33,x1:1.37,y0:.74,y1:1.04,z0:.2,z1:.24,yaw:0,k:`metal`},{x0:1,x1:1.125,y0:.74,y1:.77,z0:-.03,z1:.34,yaw:0,k:`plast`},{x0:.985,x1:1.44,y0:0,y1:.5,z0:.5,z1:.72,yaw:0,k:`metal`},{x0:1.065,x1:1.245,y0:.74,y1:.81,z0:-.47,z1:-.37,yaw:.35,k:`tissu`},{x0:.895,x1:1.475,y0:0,y1:2.01,z0:.845,z1:1.385,yaw:0,k:`bois`},{x0:1.175,x1:1.475,y0:0,y1:2.5,z0:1.385,z1:1.8,yaw:0,k:`mur`},{x0:1.02,x1:1.34,y0:2.01,y1:2.194,z0:1.02,z1:1.16,yaw:0,k:`carton`},{x0:.95,x1:1.01,y0:2.01,y1:2.0999999999999996,z0:1.24,z1:1.3,yaw:0,k:`plast`},{x0:-.02,x1:.64,y0:0,y1:.43,z0:1.585,z1:1.8,yaw:0,k:`carton`},{x0:-1.4700000000000002,x1:-1.07,y0:.713,y1:.745,z0:-1.6400000000000001,z1:.36,yaw:0,k:`pierre`},{x0:-1.19,x1:-1.13,y0:0,y1:.745,z0:.19,z1:.25,yaw:0,k:`metal`},{x0:-1.43,x1:-1.3699999999999999,y0:0,y1:.745,z0:.19,z1:.25,yaw:0,k:`metal`},{x0:-1.19,x1:-1.13,y0:0,y1:.745,z0:-.5800000000000001,z1:-.52,yaw:0,k:`metal`},{x0:-1.43,x1:-1.3699999999999999,y0:0,y1:.745,z0:-.5800000000000001,z1:-.52,yaw:0,k:`metal`},{x0:-1.19,x1:-1.13,y0:0,y1:.745,z0:-1.48,z1:-1.42,yaw:0,k:`metal`},{x0:-1.4,x1:-1.12,y0:.745,y1:.8310000000000001,z0:-.02,z1:.3,yaw:0,k:`carton`},{x0:-1.42,x1:-1.12,y0:.745,y1:.9450000000000001,z0:-1.56,z1:-1.02,yaw:0,k:`tissu`},{x0:-1.36,x1:-1.25,y0:.745,y1:.81,z0:-.3,z1:-.08,yaw:-.3,k:`carton`},{x0:-1.4,x1:-1.26,y0:.745,y1:.77,z0:-.77,z1:-.63,yaw:0,k:`metal`},{x0:.12,x1:.63,y0:.4,y1:.515,z0:-.23,z1:.27,yaw:0,k:`tissu`},{x0:-.040000000000000036,x1:.15999999999999998,y0:.42,y1:1.2,z0:-.24000000000000002,z1:.28,yaw:0,k:`tissu`},{x0:.13999999999999999,x1:.56,y0:.73,y1:.785,z0:-.305,z1:-.25,yaw:0,k:`plast`},{x0:.13999999999999999,x1:.56,y0:.73,y1:.785,z0:.29000000000000004,z1:.34500000000000003,yaw:0,k:`plast`},{x0:.31,x1:.41,y0:0,y1:.4,z0:-.030000000000000002,z1:.07,yaw:0,k:`metal`},{x0:-.395,x1:-.245,y0:0,y1:.62,z0:.21,z1:.6699999999999999,yaw:.25,k:`metal`},{x0:.96,x1:1.15,y0:0,y1:.38,z0:-.4,z1:-.105,yaw:0,k:`tissu`},{x0:.46,x1:.54,y0:0,y1:.28,z0:-.66,z1:-.58,yaw:0,k:`plast`}],relief:{x0:-.95,z0:-1.68,dx:.06,dz:.06,nx:40,nz:24,h:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.542,.539,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.525,.535,.545,.547,.551,.55,.547,.544,.607,.606,.541,.53,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.533,.527,.53,.534,.528,.535,.549,.553,.539,.522,.522,.54,.541,.534,.536,.532,.533,.544,.597,.591,.596,.606,.6,.589,.592,.609,.611,0,0,0,0,0,0,0,0,0,0,0,0,.546,.555,.534,.533,.539,.522,.516,.532,.545,.542,.527,.524,.539,.541,.535,.538,.534,.523,.523,.597,.589,.584,.593,.593,.587,.594,.605,.603,0,0,0,0,0,0,0,0,0,0,0,0,.547,.557,.536,.534,.544,.532,.521,.522,.529,.542,.54,.537,.542,.543,.539,.543,.547,.531,.512,.598,.602,.592,.594,.597,.595,.6,.602,.596,0,0,0,0,0,0,0,0,0,0,0,0,.542,.55,.536,.535,.543,.534,.536,.535,.525,.529,.529,.525,.524,.523,.523,.535,.552,.542,.52,.57,.575,.575,.569,.568,.567,.575,.574,.559,0,0,0,0,0,0,0,0,0,0,0,0,.54,.551,.543,.54,.539,.53,.536,.545,.54,.533,.529,.524,.517,.512,.52,.543,.559,.541,.522,.549,.557,.554,.555,.553,.543,.547,.537,.523,0,0,0,0,0,0,0,0,0,0,0,0,.546,.551,.546,.55,.547,.535,.528,.535,.547,.544,.535,.538,.538,.524,.522,.54,.548,.527,.535,.54,.551,.551,.55,.542,.525,.523,.507,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.552,.533,.532,.526,.519,.521,.528,.532,.528,.53,.536,.536,.531,.53,.529,.528,.521,.536,.536,.543,.551,.547,.527,.51,.502,.493,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.542,.53,.506,.502,.5,.499,.503,.508,.507,.508,.517,.511,.509,.509,.512,.511,.501,.52,.52,.529,.54,.533,.516,.5,.49,.489,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.547,.491,.491,.49,.49,.492,.493,.494,.496,.497,.495,.494,.5,.499,.501,.49,.51,.512,.516,.524,.525,.51,.495,.489,.489,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.533,.498,.49,.489,.49,.49,.49,.49,.49,.49,.49,.491,.496,.491,.493,.489,.509,.509,.512,.515,.517,.509,.492,.489,.489,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.498,.514,.491,.489,.489,.49,.489,.489,.489,.489,.489,.489,.491,.489,.489,.489,.508,.508,.511,.509,.511,.509,.493,.489,.489,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.493,.498,.49,.49,.49,.489,.489,.489,.489,.489,.489,.488,.49,.489,.488,.489,.51,.512,.51,.512,.512,.508,.498,.49,.489,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.489,.493,.488,.486,.482,.482,.482,.482,.483,.482,.482,.482,.481,.481,.482,.481,.503,.506,.505,.504,.502,.502,.489,.483,.481,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.378,.415,.333,.363,.28,.288,.291,.286,.293,.286,.294,.287,.281,.287,.289,.424,.422,.427,.425,.422,.419,.424,.379,.296,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},tiroirs:[{x:.875,xf:1.4300000000000002,z:-.5750000000000001,w:.08,bas:.237,haut:.345,fond:.052},{x:.875,xf:1.4300000000000002,z:-.5750000000000001,w:.08,bas:.4169999999999999,haut:.5249999999999999,fond:.357},{x:.875,xf:1.4300000000000002,z:-.5750000000000001,w:.08,bas:.5970000000000001,haut:.7050000000000001,fond:.537}],ampoule:[.12,2.28,.02]},gv=1.75,_v=.42,vv=.78,yv=.36,bv=e=>e.pl?.56:1.5,xv=e=>e.pl?.4:.9,Sv={x:11.8,z:14.4,h:20},Cv=hv.ampoule.map(e=>e*8),wv=hv.tiroirs.map(e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e,t*8]))),Tv=hv.solides.filter(e=>e.y0>.1&&e.y0<.2).sort((e,t)=>(t.x1-t.x0)*(t.z1-t.z0)-(e.x1-e.x0)*(e.z1-e.z0))[0],Ev=e=>ey(e)||!!Tv&&e.y<1&&e.x>Tv.x0*8&&e.x<Tv.x1*8&&e.z>Tv.z0*8&&e.z<Tv.z1*8,ey=e=>e.x>wv[0].x+.1&&Math.abs(e.z-wv[0].z)<1.7&&e.y<wv.at(-1).haut-.2,ty=hv.solides.map(e=>{let t={...e};return t.yaw||(t.x1>1.4&&(t.x1=1.9),t.x0<-1.4&&(t.x0=-1.9),t.z1>1.74&&(t.z1=2.2),t.z0<-1.74&&(t.z0=-2.2)),{cx:(t.x0+t.x1)/2*8,cz:(t.z0+t.z1)/2*8,hx:(t.x1-t.x0)/2*8,hz:(t.z1-t.z0)/2*8,y0:t.y0*8,y1:t.y1*8,c:Math.cos(t.yaw),s:Math.sin(t.yaw),k:t.k}}),ny=hv.relief,ry=ny.x0*8,iy=ny.z0*8,ay=ny.dx*8;function oy(e,t){let n=(e-ry)/ay,r=(t-iy)/ay,i=Math.floor(n),a=Math.floor(r);if(i<0||a<0||i>=ny.nx-1||a>=ny.nz-1)return 0;let o=(e,t)=>ny.h[t*ny.nx+e]*8,s=n-i,c=r-a;return(o(i,a)*(1-s)+o(i+1,a)*s)*(1-c)+(o(i,a+1)*(1-s)+o(i+1,a+1)*s)*c}var sy=(e,t,n)=>{let r=t-e.cx,i=n-e.cz;return[r*e.c-i*e.s,r*e.s+i*e.c]},cy=(e,t,n)=>[t*e.c+n*e.s,-t*e.s+n*e.c],ly=(e,t,n,r)=>{let[i,a]=sy(e,t,n),o=Math.max(0,Math.abs(i)-e.hx),s=Math.max(0,Math.abs(a)-e.hz);return o*o+s*s<r*r};function uy(e,t,n,r=_v*.75,i=[]){let a=0,o=Math.abs(e-1.44)<6.4&&t>-7.36&&t<10.72?`tapis`:`pierre`,s=oy(e,t);s>a&&s<n+.5+.3&&(a=s,o=`tissu`);for(let i of ty)i.y1>a&&i.y1<=n+.5&&ly(i,e,t,r)&&(a=i.y1,o=i.k);for(let s of i)s.y1>a&&s.y1<=n+.5&&ly(s,e,t,r)&&(a=s.y1,o=`metal`);return[a,o]}function dy(e,t,n,r=_v*.75){let i=Sv.h;for(let a of ty)a.y0<i&&a.y0>=n&&ly(a,e,t,r)&&(i=a.y0);return i}function fy(e,t=_v,n=gv,r=[]){let i=!1,a=Sv.x-t,o=Sv.z-t;e.x>a&&(e.x=a,i=!0),e.x<-a&&(e.x=-a,i=!0),e.z>o&&(e.z=o,i=!0),e.z<-o&&(e.z=-o,i=!0);for(let a=0;a<2;a++)for(let a of[ty,r])for(let r of a){if(r.y1<=e.y+.5||r.y0>=e.y+n)continue;let[a,o]=sy(r,e.x,e.z),s=Math.abs(a)-r.hx,c=Math.abs(o)-r.hz;if(s>=t||c>=t)continue;let l=0,u=0;if(s>0&&c>0){let e=Math.hypot(s,c);if(e>=t)continue;let n=(t-e)/e;l=s*n*Math.sign(a),u=c*n*Math.sign(o)}else s>c?l=(t-s)*Math.sign(a||1):u=(t-c)*Math.sign(o||1);let[d,f]=cy(r,l,u);e.x+=d,e.z+=f,i=!0}return e.x=Math.max(-a,Math.min(a,e.x)),e.z=Math.max(-o,Math.min(o,e.z)),i}function py(e,t,n,r,i,a,o=null){let s=1,c=null,l=(e,t,n,r,i)=>{e>=0&&e<s&&(s=e,c={t:e,nx:t,ny:n,nz:r,k:i})};r>0&&l((Sv.x-e)/r,-1,0,0,`mur`),r<0&&l((-Sv.x-e)/r,1,0,0,`mur`),a>0&&l((Sv.z-n)/a,0,0,-1,`mur`),a<0&&l((-Sv.z-n)/a,0,0,1,`mur`),i>0&&l((Sv.h-t)/i,0,-1,0,`mur`),i<0&&l(-t/i,0,1,0,`pierre`);let u=(e,n,r,a,o,c,u,d,f,p)=>{let m=0,h=s,g=0,_=0,v=0,y=(e,t,n,r,i,a,o)=>{if(Math.abs(t)<1e-9)return e>=n&&e<=r;let s=(n-e)/t,c=(r-e)/t,l=-1;return s>c&&([s,c]=[c,s],l=1),s>m&&(m=s,g=i*l,_=a*l,v=o*l),h=Math.min(h,c),m<=h};y(e,r,-o,o,1,0,0)&&y(n,a,-c,c,0,0,1)&&y(t,i,u,d,0,1,0)&&m>0&&(p&&([g,v]=cy(p,g,v)),l(m,g,_,v,f))};for(let t of o?[ty,o]:[ty])for(let i of t){let[t,o]=sy(i,e,n);u(t,o,r*i.c-a*i.s,r*i.s+a*i.c,i.hx,i.hz,i.y0,i.y1,i.mur||i.k,i)}if(Math.min(t,t+i)<5.4){let o=Math.ceil(Math.hypot(r,i,a)*s/.35)||1;for(let c=1;c<=o;c++){let u=s*c/o,d=oy(e+r*u,n+a*u);if(d>0&&t+i*u<d&&t+i*u>2.2){l(Math.max(0,u-s/o),0,1,0,`tissu`);break}}}return c}var my=(e,t,n=1.4)=>{let r=e.y+(e.pl?.55:n),i=t.y+(t.pl?.45:n);return!py(e.x,r,e.z,t.x-e.x,i-r,t.z-e.z)},hy=[[-.95,0,1.3],[.1,.5,-1.1],[-1.27,.745,-.25],[.7,0,1.15],[1.05,.74,.05],[1.15,2.01,1.25],[-.3,0,-.5],[-1.2,0,.8],[.36,.51,.02],[-.35,.5,-1.4]].map(e=>e.map(e=>e*8)),gy=[[.42,.515,.02],[1.12,2.01,1.33],[-1.25,.745,-.86],[-.35,.52,-1],[1.15,.02,.15],[-.95,0,1.5],[1.17,.052,-.575],[.15,0,-1.25]].map(e=>e.map(e=>e*8)),W=Math.hypot,_y=(e,t,n)=>e<t?t:e>n?n:e,G=(e=1,t)=>t===void 0?Math.random()*e:e+Math.random()*(t-e),vy=e=>e[Math.random()*e.length|0],yy=(...e)=>vy(e)(),by=(e,t)=>{let n=Math.cos(t);return[-Math.sin(e)*n,Math.sin(t),-Math.cos(e)*n]},xy=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},Sy=e=>Math.round(e*100)/100,Cy=e=>uy(e.x,e.z,e.y+.3)[0],wy=(e,t,n)=>Math.min(1,e.anT*t)*Math.min(1,(.55-e.anT)*n),Ty={avant:{corps(e,t,n){n>0||(e.x=1.5+t.pitch,e.a=.15,e.z=0)},vue(e,t,n){if(n>0)return;let r=wy(t,9,6);e.x+=(1.25-e.x)*r,e.a+=(.25-e.a)*r}},large:{corps(e,t,n){e.x=1.45+t.pitch,e.a=.2,e.z=n*.28},vue(e,t,n){let r=wy(t,10,5);e.x+=(1.3-e.x)*r,e.a+=(.35-e.a)*r,e.y+=n*r*.25}},touche:{corps(e,t,n){n<0||(e.x=1.5+t.pitch,e.a=.1+t.anT,e.z=-.1)},vue(e,t,n){let r=Math.sin(Math.min(1,t.anT/.3)*Math.PI);n>0&&(e.x+=r*.7,e.a-=r*.8)}}},Ey={tape:{pose:Ty.touche,vif:1},sonar:{pose:Ty.large},leurre:{pose:Ty.avant}};function e2(e,t,n,{r,d:i,pousse:a,haut:o,tourne:s=0,garde:c}){return e.auth&&e.autour(t.x,t.y+.8,t.z,r,(c,l)=>{if(!e.ennemi(t,c)||!my(t,c,1))return;let u=1-l/r*.45,d=Math.max(.4,W(c.x-t.x,c.z-t.z));e.blesse(c,i*u,t.id,n)&&e.impulsion(c,((c.x-t.x)*a-(c.z-t.z)*s)/d*u,o*u,((c.z-t.z)*a+(c.x-t.x)*s)/d*u)}),c||(e.tirs=e.tirs.filter(n=>{let i=e.J.get(n.id);return!i||!e.ennemi(t,i)||W(n.x-t.x,n.y-t.y-1,n.z-t.z)>r})),{r}}function t2(e,t,n,{hx:r,hz:i,bl:a,life:o,hp:s}){let[c,,l]=by(n.w,0),u=n.x+c*2,d=n.z+l*2,f=uy(u,d,n.y+.4)[0];e.murs.push({mur:`bouclier`,id:t.id,eq:t.eq,cx:u,cz:d,hx:r,hz:i,bl:a,y0:f,y1:f+2.5,c:Math.cos(n.w),s:Math.sin(n.w),t:0,life:o,hp:s})}var n2=(e,t,n)=>W(n,t.y+xv(t)-e.y)<e.r+.4,r2=(e,t,{L:n,l:r})=>r<e.r+.5&&G()<n.tech&&[t.x-e.x||.1,t.z-e.z||.1],i2=(e,t,{S:n,L:r,l:i})=>e.t<e.tel&&i>e.r-.8&&n.dansTer(t)&&G()<r.tech+.2&&[e.x-t.x,e.z-t.z],a2=(e,t,{L:n,i:r})=>{e.t>e.tel-.14&&e.t<e.tel&&!e[`v`+t.id]&&(e[`v`+t.id]=1,G()<n.esq*.6&&r.ne++)};function o2(e,{X:t,P:n,e:r},i,a,o){let s=uy(n.x,n.z,n.y+.3)[0];t.onde(n.x,s,n.z,e.r*1.25,r,.6,3),i(s),t.anneau(n.x,n.y+.9,n.z,e.r,r,.4,2),t.flash(n.x,n.y+1.2,n.z,8,r,3,.3);for(let e=0;e<40*t.q.dens;e++){let e=Math.random()*6.283;t.add.met(n.x+Math.cos(e),s+.15+Math.random()*a,n.z+Math.sin(e),Math.cos(e)*24,o,Math.sin(e)*24,{k:1,r:.035,vie:.35,c:t.lin(r).map(e=>e*2.6),f:4})}return t.fumee(n.x,s+.2,n.z,10,[.6,.58,.52],1,6,.8,.3),s}var s2=(e,t,n,r,i,a)=>{t.d=i(e.gd.disque,e.sol(r,e.F.cercle),n.r,1,n.r,a)},c2=e=>Cy(e)-e.y+.06,l2={n:`Karim`,titre:`L'Émeraude`,hp:100,vit:1,taille:1,c:{base:`#0d3b2c`,accent:`#d8a43a`,sombre:`#15181a`,metal:`#9aa3a6`,lumiere:`#35f0a4`},e:`#2fe6a0`,tir:{n:`Éclats d'émeraude`,d:`Rafale rapide et précise.`,cad:.2,projectile:`eclat`,matiere:[`metal`,3800],son(e,t,n){e.joue(`verreP`,t*.55,n,1.5),e.souffle(t*.55,n,5200,1500,.09,1.2),e.corps(t*.4,n,420,130,.07,`triangle`)}},a1:{n:`Attraction`,cd:8,i:`attraction`,d:`Un puits qui aspire tout le monde vers lui.`},a2:{n:`Répulsion`,cd:7,i:`repulsion`,d:`Une onde qui repousse autour de toi. Juste après l'Attraction : Zénith, une sphère qui traverse tout.`,joue(e,t){t.c2=this.cd,t.t1<1.8?(t.c1+=4,t.c2+=4,t.t1=9,e.agit(t,`zenith`)):e.agit(t,`repulsion`)}},ter:{jp:`エメラルドの真夜中`,ro:`Emerarudo no mayonaka`,n:`Minuit d'Émeraude`,d:`Les mécanismes adverses ralentissent et les douze coups frappent.`,contre:`Une esquive au bon moment évite le coup.`,glsl:`
float khatam(vec2 p){
  vec2 q=abs(fract(p)-.5);
  float a=max(q.x,q.y)-.27,b=(q.x+q.y)*.7071-.27;
  float s=min(a,b);
  float l=tr_(s,.008);
  l=max(l,tr_(max(a,b)+.045,.005)*.7);
  if(s>0.){
    l=max(l,tr_(q.x-q.y,.006)*step(.28,max(q.x,q.y)));
    l=max(l,tr_(.5-max(q.x,q.y),.004)*.5);
  }
  return l;
}`,ciel:`vec3 c=mix(vec3(.004,.022,.018),vec3(.0,.10,.075),pow(1.-abs(d.y),5.));
      float st=h21(floor(d.xz/(abs(d.y)+.3)*70.));
      c+=step(.996,st)*vec3(.6,1,.85)*.5*(.6+.4*sin(t*2.+st*900.));
      if(d.y>.02){
        vec2 p=d.xz/d.y;
        float r=length(p),a=atan(p.x,-p.y);
        c+=(tr_(r-1.5,.02)+tr_(r-1.66,.008)+tr_(r-.5,.008))*vec3(.95,.66,.22)*1.6;
        float n=fract(a/6.28318*12.+.5)-.5;
        float m=fract(a/6.28318*60.+.5)-.5;
        c+=(1.-smoothstep(.02,.03,abs(n)*r*.52))*step(1.2,r)*step(r,1.44)*vec3(.3,1.8,1.1);
        c+=(1.-smoothstep(.004,.01,abs(m)*r*.105))*step(1.36,r)*step(r,1.44)*vec3(.8,.6,.3);
        for(int i=0;i<2;i++){
          float an=i==0?-t*.9:-t*.075;
          vec2 q=mat2(cos(an),-sin(an),sin(an),cos(an))*p;
          float L=i==0?1.3:.85;
          c+=(1.-smoothstep(.0,.012,abs(q.x)-(i==0?.012:.026)*(1.-q.y/L*.7)))*step(-.12,q.y)*step(q.y,L)*vec3(.5,2.2,1.4);
        }
        c+=khatam(p*1.1)*vec3(.0,.35,.22)*smoothstep(1.7,2.4,r)*exp(-r*.28);
      }
      return c;`,dom:`vec3 r=reflect(-V,N);
      r.y=abs(r.y);
      float w=vn(P.xz*1.3+t*.3)*.03;
      float l=khatam(p*.36);
      vec3 c=ciel(1,normalize(r+w),t)*.55+vec3(.004,.016,.012);
      float pu=.5+.5*sin(d*.5-t*3.);
      return c+l*mix(vec3(.75,.50,.15),vec3(.05,1.1,.65),pu)*exp(-d*.03)*.8*(.4+.6*occ);`,zone:`coup`,lampe:70,lent:{vitesse:.55,cadence:1.7,vol:1.5,recharge:.5},pas(e,t,n,r){t.n=.7;for(let e of n)r({y0:`coup`,c:e.id,x:e.x,y:e.y,z:e.z,r:1,tel:.42,life:.8,d:6})},prise:[`karim-6`,2.55,1.08],voix({F:e,ch:t,plus:n}){return t(e(`lowshelf`,200,6)),n(.011,.55,.45),n(.19,.28,.3),{rate:.93}},decor({g:e,r:t,M:n,mk:r,cer:i,G:a,fusion:o}){let s=[new ud(5,.7,6,48),new ud(1.4,.4,6,24)];for(let e=0;e<24;e++)s.push(a.b(.8,1,.9,0,5.9,0).rotateZ(e*Math.PI/12));for(let e=0;e<5;e++)s.push(a.b(.6,3.4,.5,0,3.1,0).rotateZ(e*1.2566));e.a=r(o(s),n(`#b8862f`,.95,.28,`#1a1004`),14,(e,n)=>{i(e,n,14,26,58,1+t()*16),e.lookAt(0,e.position.y,0),e.scale.setScalar(.6+t()*1.3)}),r(new ad(1).scale(.6,2.4,.6),n(`#0f8f5f`,.3,.08,`#0a5a3a`),34,(e,n)=>{i(e,n,34,20,60,t()*13),e.rotation.set(t()*.5,t()*6,t()*.5),e.scale.setScalar(.4+t()*1.3)})}},corps:{ep:.3,ha:.125,deploie:[2.5,.3,.7,2.5,.3,.7]},icones:{attraction:`<circle cx="12" cy="12" r="2.6"/><path d="M12 2v5M12 22v-5M2 12h5M22 12h-5M10 5l2 2 2-2M10 19l2-2 2 2M5 10l2 2-2 2M19 10l-2 2 2 2"/>`,repulsion:`<circle cx="12" cy="12" r="2.6"/><path d="M12 7V2M12 17v5M7 12H2M17 12h5M10 4l2-2 2 2M10 20l2 2 2-2M4 10l-2 2 2 2M20 10l2 2-2 2"/>`,tir:`<path d="M12 2l5 8-5 12-5-12zM7 10h10"/>`},mort:{eclat:`aux éclats`,zenith:`avec Zénith`,puits:`dans l'Attraction`,repulsion:`par Répulsion`},bot:{vtir:62,enchaine(e,t,{pret:n,dt:r,L:i}){e.t1>.5&&e.t1<1.6&&e.c2<=0&&n&&G()<r*i.tech*3&&t.n2++}},conseil:(e,t)=>e.t1<1.8&&e.c2<=0&&(t?`Répulsion maintenant : Zénith !`:`E maintenant : Zénith !`),objets:({fusion:e,E:t})=>({aiguille:e([new cu(.16,2.4,4).rotateX(Math.PI).translate(0,1.2,0),new cu(.16,.8,4).translate(0,2.8,0)]),mAig:t(`#4dffb8`,2.6)}),actions:{attraction:{pose:Ty.avant,faire(e,t,n){let r=e.vise(t,n,20);return e.zone(t,{y0:`puits`,x:r.x,y:r.y+.6,z:r.z,r:5.2,life:1.7,d:2.2,tick:.28}),{q:r}},image(e,{X:t,e:n,vx:r,vy:i,vz:a}){t.dome(e.q.x,e.q.y+.6,e.q.z,5.2,n,.6),t.lueur(r,i,a,.7,n,.2)},son(e,t,n){e.souffle(.8,t,2600,130,1.2,1.6,`bandpass`,.25),e.corps(.7,t,80,34,1.3,`sine`,.3)}},repulsion:{pose:Ty.large,faire:(e,t)=>e2(e,t,`repulsion`,{r:6.2,d:24,pousse:19,haut:5}),image(e,t){let{X:n,P:r,e:i}=t;o2(e,t,()=>n.dome(r.x,r.y+.9,r.z,e.r,i,.42),1.6,0)},son(e,t,n){e.corps(1,n,170,30,.45),e.souffle(.9,n,300,3800,.3,.7),e.joue(`verre`,.6,n,.7)}},zenith:{pose:Ty.large,faire(e,t,n){e.zones=e.zones.filter(e=>e.y0!==`puits`||e.id!==t.id),e.tire(t,`zenith`,n,{lat:0}),e.auth&&e.dit({k:`ral`,f:.35,d:.22})},image(e,{X:t,vue:n,P:r,e:i,m:a,vx:o,vy:s,vz:c}){t.dome(r.x,r.y+.9,r.z,3.4,i,.5),t.flash(o,s,c,8,`#35f0a4`,2,.35),t.anneau(o,s,c,3,`#d8a43a`,.3),a&&(n.ab=1,n.secoue(.7))},son(e,t,n){e.corps(1,n,60,210,.3,`sine`,.4),e.corps(1,n,230,24,1),e.souffle(1,n,5e3,90,1,.6),e.joue(`verre`,.8,n,.5)}}},tirs:{eclat:{v:62,d:6.8,r:.28,vie:.9,couleur:`#35f0a4`,trainee:[[.1,1.7,1],.055],trait:[.1,1.9,1.1],forme:({E:e})=>[new ad(.13).scale(.6,.6,2.6),e(`#35f0a4`,2.4),80]},zenith:{v:17,d:42,r:1.5,vie:1.5,perce:1,tenace:1,rang:1,couleur:`#35f0a4`,trainee:[[.2,2,1.2],.8],trait:[.2,2.4,1.4],forme:()=>[new rd(1.25,4),new yd({transparent:!0,uniforms:{t:{value:0}},vertexShader:`varying vec3 n,v,o;void main(){o=position;n=normalize(normalMatrix*mat3(instanceMatrix)*normal);vec4 m=modelViewMatrix*instanceMatrix*vec4(position,1.);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec3 n,v,o;uniform float t;void main(){float f=1.-abs(dot(n,v));float w=sin(o.x*7.+t*13.)*sin(o.y*8.-t*11.)*sin(o.z*7.+t*9.);vec3 c=mix(vec3(.01,.06,.045),vec3(.2,2.6,1.5),pow(f,1.6)+smoothstep(.25,.6,w)*.8);c+=vec3(1.6,1.,.3)*pow(f,5.);gl_FragColor=vec4(c,.93);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),6],tourne:(e,t,n)=>e.rotateZ(n*6),sillage(e,t,n){e.flash(t.x,t.y,t.z,5,`#35f0a4`,2.4,.06);for(let r=0;r<3*e.q.dens;r++){let r=G(6.28),i=G(1.4,2.4);e.add.met(t.x+Math.cos(r)*i,t.y+G(-1.4,1.4),t.z+Math.sin(r)*i,-Math.cos(r)*8,G(-2,2),-Math.sin(r)*8,{k:1,r:.03,vie:.25,c:n})}}}},zones:{puits:{dedans:(e,t,n)=>Math.abs(n.y+xv(n)-t.y)<t.r,bouge(e,t,n,r){let i=t.x-n.x,a=t.y-n.y-.9,o=t.z-n.z,s=W(i,a,o);if(s<t.r+1.5&&s>.5){let e=62*r/s;n.vx+=i*e,n.vz+=o*e,n.vy+=a*e*.7+12*r}},anime(e,t,n,{t:r}){for(let t=0;t<5*e.q.dens;t++){let t=G(6.28),r=G(-1.2,1.2),i=G(2,n.r);e.add.met(n.x+Math.cos(t)*i,n.y+r*i*.5,n.z+Math.sin(t)*i,-Math.cos(t)*i*3-Math.sin(t)*5,-r*i,-Math.sin(t)*i*3+Math.cos(t)*5,{k:1,r:.03,vie:.32,c:[.1,2,1.3],f:0})}e.lueur(n.x,n.y,n.z,1.1+Math.sin(r*30)*.15,`#0f6a4c`,.06,2.5),e.nor.met(n.x,n.y,n.z,0,0,0,{k:0,r:.75,vie:.06,c:[0,.02,.015],a:.95}),e.flash(n.x,n.y,n.z,4,`#35f0a4`,1.2,.06)}},coup:{frappe:(e,t,n,r,i)=>n.id===t.c&&i(n),danger:a2,cree(e,t,n,r,i){t.p=i(e.gd.aiguille,e.gd.mAig,1,1,1,8)},anime(e,t,n,{S:r,t:i,tel:a,u:o,ap:s}){let c=r.J.get(n.c);c&&n.t<a&&t.position.set(c.x,c.y,c.z),t.p.position.y=n.t<a?7-6*o*o*o:.4,t.p.visible=s<.14,t.p.rotation.y=i*8},eclate(e,t,n){let r=n.J.get(t.c);r&&(e.gerbe(r.x,r.y+1,r.z,14,[.2,1,.65],8),e.anneau(r.x,r.y+.1,r.z,1.8,`#35f0a4`,.3,2.4))},son(e,t){e.joue(`plaqueL`,.8,t,G(.45,.55)),e.corps(.6,t,95,40,.5)}}}};function u2(e,t,n,r){for(let i=0;i<n*(.4+e.q.dens);i++){let[n,i]=r();e.add.met(n,t.y+13,i,0,-62,0,{k:1,r:.05,vie:.2,c:[.9,1.3,2],f:0}),e.tm.length<40&&e.tm.push({t:.2,f:()=>{e.gerbe(n,t.y+.1,i,2,[.8,.9,1],4,{ny:.8})}})}}var d2={n:`Sied`,titre:`Le Stratège`,hp:105,vit:.98,taille:1.02,c:{base:`#1c4f9c`,accent:`#c9d3dc`,sombre:`#14161c`,metal:`#a9b2ba`,lumiere:`#6fc3ff`},e:`#58b4ff`,tir:{n:`Carreaux`,d:`Trois carreaux d'acier d'un coup.`,cad:.5,recul:.9,matiere:[`crepite`,2200],lance(e,t,n){for(let r=-1;r<=1;r++)e.tire(t,`carreau`,n,{lat:.3+r*.1,dw:r*.012||1e-9,dy:r?0:.06})},son(e,t,n){e.joue(`bois`,t*.5,n,1.5),e.joue(`clic`,t*.5,n,1.1);for(let r=0;r<2;r++)e.souffle(t*.4,n,3400,900,.1+r*.05,2)}},a1:{n:`Volée`,cd:9,i:`volee`,d:`Une pluie de flèches sur l'endroit visé.`},a2:{n:`Ligne de boucliers`,cd:11,i:`boucliers`,d:`Un mur qui arrête les tirs adverses, pas les tiens.`},ter:{jp:`最後の戦線`,ro:`Saigo no sensen`,n:`La Dernière Ligne`,d:`Un champ de bataille où les volées tombent par bandes.`,contre:`Cours vers les bandes restées sombres.`,ciel:`float y=max(d.y,0.);
      vec3 c=mix(vec3(.95,.42,.14),vec3(.12,.17,.32),pow(y,.42));
      vec2 p=d.xz/(y+.12);
      float f=fbm(p*.9+vec2(t*.03,0));
      c=mix(c,vec3(.10,.08,.11),smoothstep(.42,.75,f)*.75*smoothstep(0.,.08,y));
      c+=vec3(1.2,.5,.12)*pow(max(dot(d,normalize(vec3(.4,.05,-1))),0.),24.);
      float hl=.03+.045*fbm(vec2(atan(d.x,d.z)*5.,2.));
      c=mix(vec3(.05,.035,.04),c,smoothstep(hl,hl+.006,d.y));
      return c;`,dom:`float f=fbm(p*.7),g=mix(.5,vn(p*9.),clamp(1.4-fwidth(p.x+p.y)*9.,0.,1.));
      vec3 c=mix(vec3(.17,.115,.06),vec3(.23,.20,.08),f)*(.65+.6*g);
      c=mix(c,vec3(.09,.055,.035),smoothstep(.5,.62,fbm(p*.23+4.)));
      float s=max(dot(N,normalize(vec3(.4,.35,-1))),0.);
      return c*(vec3(.50,.52,.72)*.8*occ+vec3(2.4,1.15,.45)*(s*.8+.15));`,zone:`bande`,lampe:60,pas(e,t,n,r){let i=e.rnd;t.n=1.25;let a=(e.angle=(e.angle||0)+1)%2,o=i()*2|0;for(let e=-2;e<=2;e++)(e+2+o)%2==0&&r({y0:`bande`,a,x:t.x+(a?0:e*5.2),z:t.z+(a?e*5.2:0),y:0,r:2.6,tel:.85,life:1.5,d:18})},prise:[`sied-11`,0,1],voix({c:e,F:t,ch:n}){n(t(`highpass`,330),t(`peaking`,1500,7),t(`lowpass`,3600));let r=e.createWaveShaper();return r.curve=Float32Array.from({length:257},(e,t)=>Math.tanh((t/128-1)*3.5)),n(r),{gain:.8}},decor({g:e,r:t,M:n,mk:r,G:i,fusion:a}){let o=a([i.b(1.5,2.6,.14,0,1.4,0),i.c(.3,.3,14).rotateX(Math.PI/2).translate(0,1.6,.1),i.c(.05,4.6,6).translate(.95,2.3,-.3),new cu(.13,.5,6).translate(.95,4.8,-.3)]);for(let[e,i]of[[`#2f5f9f`,1],[`#8a2f2a`,-1]])r(o,n(e,.6,.45),60,(e,n)=>{e.position.set((n%30-14.5)*1.8+t()*.3,0,i*(24+(n/30|0)*3+t()*.4)),i>0&&(e.rotation.y=Math.PI)});r(a([i.b(.3,.3,6,0,1.6,0),i.b(5,.22,.22,0,1.9,-2.2),i.b(.3,2,.3,-.8,.8,1),i.b(.3,2,.3,.8,.8,1),i.c(.09,6,6).rotateX(Math.PI/2).translate(0,1.95,-.6)]),n(`#4b3420`,.1,.8),10,(e,t)=>{e.position.set((t%5-2)*11,0,t<5?34:-34),e.rotation.y=t<5?0:Math.PI}),r(a([i.c(.07,9,6).translate(0,4.5,0),i.b(.05,2.2,3.4,0,7.6,1.7)]),n(`#c9d3dc`,.1,.8),16,(e,n)=>{e.position.set((n%8-3.5)*7,0,n<8?29:-29),e.rotation.y=1.2+t()*.4})}},corps:{ep:.33,ha:.131,deploie:[1.62,.05,.05,.5,1.4,.5],deux:1,garde:(e,t)=>t>0,vue(e,t){t>0||(e.x=.35,e.a=1.35,e.z=.25)},apres(e){e.avantG.rotation.x=1,e.brasG.rotation.x=.45+e.brasG.rotation.x*.3}},icones:{volee:`<path d="M5 3v11M12 6v12M19 3v11M2.5 11.5 5 14l2.5-2.5M9.5 15.5 12 18l2.5-2.5M16.5 11.5 19 14l2.5-2.5M4 21.5h16"/>`,boucliers:`<path d="M8 5 2.5 6.5V12c0 4 2.5 6 5.5 7.5 3-1.5 5.5-3.5 5.5-7.5V6.5zM13.5 5.6 16 5l5.5 1.5V12c0 4-2.5 6-5.5 7.5"/>`,tir:`<path d="M3 21 20 4M14 4h6v6M3 14l9-9M10 21l9-9"/>`},mort:{carreau:`au carreau`,volee:`sous une Volée`},bot:{vtir:74,a2:e=>e>6},actions:{volee:{pose:Ty.avant,faire(e,t,n){let r=e.vise(t,n,24);return e.zone(t,{y0:`volee`,x:r.x,y:Cy(r),z:r.z,r:3.8,tel:.5,life:1.65,tick:.14,d:5.2}),{q:r}},son(e,t){for(let n=0;n<7;n++)e.joue(`lame`,.25,t,G(1.4,2),{dans:.2+n*G(.06,.12)});e.souffle(.6,t,900,4200,.6,2,`bandpass`,.3)}},boucliers:{pose:Ty.large,faire:(e,t,n)=>t2(e,t,n,{hx:2.4,hz:.14,bl:!1,life:5.5,hp:110}),image(e,{X:t,S:n}){let r=n.murs.at(-1);r&&t.fumee(r.cx,r.y0,r.cz,10,[.6,.58,.5],.8,2.5)},son(e,t,n){for(let t=0;t<4;t++)e.joue(t%2?`metalL`:`plaqueL`,.6,n,G(.6,.9),{dans:t*.05})}}},murs:{est:e=>!e.bl,max:8,forme:({G:e,M:t,fusion:n})=>[n([...[-2,-1,0,1,2].flatMap(t=>[e.b(.9,2.3,.1,t*.95,1.25,0),e.c(.17,.14,14).rotateX(Math.PI/2).translate(t*.95,1.4,-.07),e.b(.94,.08,.14,t*.95,2.38,0),e.b(.94,.08,.14,t*.95,.14,0)])]),t(`#3f74bd`,.75,.32)],place(e,t,n,r){let i=Math.min(1,n.t*5)*Math.min(1,(n.life-n.t)*4);return r.position.set(n.cx,n.y0-(1-i)*2.5,n.cz),r.rotation.set(0,Math.atan2(n.s,n.c),0),r.updateMatrix(),e.setMatrixAt(t++,r.matrix),t}},tirs:{carreau:{v:74,g:4,d:6.6,r:.28,vie:.9,couleur:`#cfe4ff`,trainee:[[.5,.7,1.1],.03],trait:[.6,.8,1.1],forme:({G:e,M:t,fusion:n})=>[n([e.c(.022,.8,6).rotateX(Math.PI/2),new cu(.06,.2,6).rotateX(-Math.PI/2).translate(0,0,-.48),...[0,1,2].map(t=>e.b(.012,.11,.2,0,.06,.33).rotateZ(t*2.094))]),t(`#b9c3cc`)]}},zones:{volee:{dedans:(e,t,n)=>n.y>t.y-2&&n.y<t.y+5&&e.aciel(n),danger:r2,cree:s2,anime(e,t,n,{tel:r}){n.t>r-.3&&n.t<n.life-.1&&u2(e,n,1.6,()=>{let e=G(6.28),t=Math.sqrt(G())*n.r;return[n.x+Math.cos(e)*t,n.z+Math.sin(e)*t]})}},bande:{frappe:(e,t,n,r,i)=>Math.abs(t.a?n.z-t.z:n.x-t.x)<t.r&&i(n),danger(e,t){let n=e.a?t.z-e.z:t.x-e.x;if(Math.abs(n)<e.r+.2)return e.a?[0,Math.sign(n)||1]:[Math.sign(n)||1,0]},cree(e,t,n,r,i){t.d=i(e.gd.plan,e.sol(`#ffb45c`,e.F.bande),n.a?27:n.r*2,1,n.a?n.r*2:27)},anime(e,t,n,{tel:r}){n.t>r-.2&&n.t<r+.25&&u2(e,n,5,()=>{let e=G(-13,13),t=G(-n.r,n.r);return[n.x+(n.a?e:t),n.z+(n.a?t:e)]})},son(e,t){for(let n=0;n<6;n++)e.joue(`lame`,.3,t,G(1.3,2),{dans:n*.04});e.joue(`pierre`,.6,t,.8)}}}},f2={n:`Lame`,titre:`La Découpe`,hp:96,vit:1.08,taille:.98,c:{base:`#d9dcdd`,accent:`#b3202c`,sombre:`#191416`,metal:`#c3c9cc`,lumiere:`#ff4a55`},e:`#ff5560`,tir:{n:`Entaille`,d:`Une coupe large qui file droit.`,cad:.44,recul:.5,matiere:[`blanc`,5200],lance(e,t,n,r){e.tire(t,`entaille`,n,{lat:0,roul:(r()-.5)*2.4})},son(e,t,n){e.joue(`lame`,t*.8,n,1.25),e.souffle(t*.7,n,1400,6200,.15,1.6)}},a1:{n:`Quadrillage`,cd:8,i:`quadrillage`,d:`Découpe l'endroit visé en petits carrés.`},a2:{n:`Coupe nette`,cd:6,i:`coupe`,d:`Tu traverses ta cible. Si tu touches, ça recharge plus vite.`},ter:{jp:`千の刃の工房`,ro:`Sen no yaiba no kōbō`,n:`L'Atelier des Mille Coupes`,d:`De grandes coupes balayent tout l'espace.`,contre:`Coupe basse : saute. Coupe haute : reste au sol.`,ciel:`vec3 c=mix(vec3(.80,.78,.74),vec3(.93,.92,.90),smoothstep(-.1,.8,d.y));
      for(int i=0;i<7;i++){
        float a=h21(vec2(i,3))*6.28,o=h21(vec2(i,9))*.9-.2;
        float l=dot(d,normalize(vec3(cos(a),1.4*sin(a*2.3),sin(a))))-o;
        c=mix(c,i%3==0?vec3(.75,.02,.05):vec3(.03),(1.-smoothstep(.0,.004+.004*sin(t+float(i)),abs(l)))*.9);
        if(i%3==0)c*=l>0.?1.:.93;
      }
      return c;`,dom:`vec3 c=vec3(.80,.785,.75)*(.55+.45*occ);
      vec2 q=p*.31;
      vec2 g=abs(fract(q)-.5);
      c=mix(c,vec3(.05),smoothstep(.492,.497,max(g.x,g.y)));
      for(int i=0;i<3;i++){
        float a=float(i)*1.9+.4;
        float o=dot(P,normalize(vec3(cos(a),.35,sin(a))))+float(i)*4.;
        c=mix(c,vec3(.72,.02,.05),tr_(mod(o+t*(.6+float(i)*.3),11.)-5.5,.03));
      }
      return c;`,zone:`coupe`,lampe:260,pas(e,t,n,r){let i=e.rnd;t.n=1,r({y0:`coupe`,bas:+(i()<.55),a:i()*6.28,x:t.x,y:t.y,z:t.z,r:t.r,tel:.85,life:1.2,d:13})},prise:[`lame-5`,0,1.12],voix({c:e,F:t,osc:n,ch:r,plus:i}){let a=e.createGain();return a.gain.value=.72,n(`sine`,64,.28,a.gain),r(t(`highshelf`,3200,6),a),i(.007,.5,.3),{rate:1.04}},son(e){for(let t=0;t<5;t++)e.joue(`lame`,.6,null,G(.6,1),{dans:.5+t*.09})},decor({g:e,r:t,M:n,mk:r,cer:i,G:a,fusion:o}){e.a=r(o([new cu(.9,9,4).scale(1,1,.16).translate(0,4.5,0),a.b(1.5,.3,.5,0,-.1,0),a.c(.16,1.8,8).translate(0,-1.1,0)]),n(`#e6e8ea`,1,.14),46,(e,n)=>{i(e,n,46,19,60,t()<.5?1.2:6+t()*14),e.rotation.set(e.position.y<2?3.1+t()*.4:t()*6,t()*6,t()*.5),e.scale.setScalar(.6+t()*1.2),e.position.y<2&&(e.position.y=7*e.scale.y)})}},corps:{ep:.264,ha:.1175,deploie:[-.45,.1,1.05,-.45,.1,1.05],elan:.55,garde:(e,t)=>e.cf>-1.2&&t>0,tir(e,t,n,r){e.z+=r*t*.9,e.x+=t*.5},vue(e,t){e.x=t>0?.78:.5,e.a=1},vueTir(e,t,n,r){let i=Math.sin(Math.min(1,t.anT/.26)*Math.PI);e.x+=i*.6,e.z+=r*(i*1.1-.3*i),e.y+=r*i*.7}},icones:{quadrillage:`<path d="M8 2v20M16 2v20M2 8h20M2 16h20"/>`,coupe:`<path d="M21 3 8 16M21 3l-2 6-8 8M5 13l6 6M8 16l-5 5"/>`,tir:`<path d="M3 6c7-4 16 1 18 12-5-6-11-8.5-18-12z"/>`},mort:{entaille:`d'une entaille`,grille:`par Quadrillage`,coupe:`d'une Coupe nette`},bot:{approche:7,portee:22},apres(e,t){if(e.auth&&t.fend>0)for(let n of e.vivants())e.ennemi(t,n)&&!t.fendu.has(n.id)&&W(n.x-t.x,n.y-t.y,n.z-t.z)<1.9&&(t.fendu.add(n.id),e.blesse(n,26,t.id,`coupe`,{fort:1})&&(t.c2=Math.min(t.c2,2.5)))},actions:{quadrillage:{pose:Ty.avant,faire(e,t,n){let r=e.vise(t,n,24);return e.zone(t,{y0:`grille`,x:r.x,y:r.y,z:r.z,r:2.9,tel:.5,life:.85,d:31,w:n.w}),{q:r}},son(e,t){for(let n=0;n<6;n++)e.joue(`lame`,.5,t,G(1,1.8),{dans:.42+n*.03})}},coupe:{vif:1,pose:{corps(e,t,n){e.x=-.6,e.z=n*.7,e.a=.2},vue(e,t,n){e.x=.9,e.y=n*-.5,e.a=.4}},faire(e,t,n){let[r,i,a]=by(n.w,_y(n.q,-.5,.6));t.own&&(t.vx=r*30,t.vy=i*24,t.vz=a*30,t.libre=.26),t.fend=.26,t.fendu=new Set},image(e,{X:t,vue:n,P:r,m:i,dx:a,dy:o,dz:s}){for(let e=0;e<24*n.q.dens;e++)t.add.met(r.x+Math.random()-.5,r.y+.4+Math.random(),r.z+Math.random()-.5,a*45,o*45,s*45,{k:1,r:.03,vie:.24,c:[3,.4,.5],f:3});i&&(n.ab=.5)},son(e,t,n){e.joue(`lame`,1,n,.9),e.souffle(.9,n,900,7e3,.25,1.4)}}},tirs:{entaille:{v:44,d:16.2,r:.8,vie:.62,couleur:`#ff5a66`,trainee:[[2,.3,.4],.34],trait:[2.2,.3,.4],large:.06,marque:[.8,1],forme({dbl:e}){let t=[];for(let e=0;e<=24;e++){let n=(e/24-.5)*2.7;t.push([Math.sin(n)*1.05,-Math.cos(n)*.8+.4,.02+.17*Math.cos(n/2.7*Math.PI)])}let n=[],r=[];t.forEach(([e,t,i],a)=>{if(n.push(e,0,t-i,e,.015,t,e,0,t+i*.55),a){let e=a*3;r.push(e-3,e,e-2,e-2,e,e+1,e-2,e+1,e-1,e-1,e+1,e+2)}});let i=new bo;return i.setAttribute(`position`,new ao(n,3)),i.setIndex(r),[i,e(`#ff5a66`,3.2)]}}},zones:{grille:{secoue:1,partout:1,frappe:(e,t,n,r,i)=>n2(t,n,r)&&i(n,1),danger:r2,anime(e,t,n,{c:r,tel:i}){if(!(n.t>=i)){if(Math.random()<.8){let t=G(6.28);e.add.met(n.x+Math.cos(t)*n.r,n.y+G(-1,1.5),n.z+Math.sin(t)*n.r,0,0,0,{k:0,r:.12,vie:.15,c:[2.6,.35,.4]})}t.d||s2(e,t,n,r,t.ajoute,c2(n))}},eclate(e,t,n,r){let{x:i,y:a,z:o}=t,s=Math.cos(t.w||0),c=Math.sin(t.w||0);for(let n=-3;n<=3;n++)for(let r=0;r<2;r++){let l=n*.75,u=Math.sqrt(Math.max(0,t.r*t.r-l*l));for(let t=0;t<3;t++){let n=(t-1)*u*.66,d=r?l:n,f=r?n:l,p=+!r;e.add.met(i+s*d,a+.7+f,o-c*d,(p?s:0)*.01,r?.01:0,(p?-c:0)*.01,{k:4,r:u*.62,vie:.3+G(.1),c:[3.4,.5,.6],f:0,q:0})}}e.gerbe(i,a+.6,o,30,[1,.3,.3],10),e.flash(i,a+1,o,6,`#ff5560`,3);for(let t=0;t<5;t++)e.marque(i+G(-2,2),uy(i,o,a+.3)[0],o+G(-2,2),0,1,0,G(.6,1.2),1,G(3),r)}},coupe:{frappe(e,t,n,r,i){let a=n.y-uy(n.x,n.z,n.y)[0];(t.bas?a<.75:a>=.75)&&i(n,1)},danger(e,t,{L:n,i:r}){e.bas&&e.t>e.tel-.25&&e.t<e.tel&&n.esq>G()*.9&&(r.saut=!0)},alerte:(e,t,n)=>n&&[t?e.bas?`Coupe basse : saute !`:`Coupe haute : reste au sol !`:``,.9],cree(e,t,n,r,i){t.d=i(e.gd.disque,e.sol(n.bas?`#ff3a45`:`#ffffff`,`k=(1.-smoothstep(.9,1.,r))*(.10+.5*smoothstep(.94,1.,fract(w.x*.6+w.z*.35)))*(.25+u);`),n.r,1,n.r,0)},anime(e,t,n,{S:r}){let i=r.J.get(r.moi),a=i?uy(i.x,i.z,i.y)[0]:n.y;t.position.y=a+(n.bas?.35:1.5)},eclate(e,t){let{x:n,y:r,z:i}=t;e.flash(n,r+2,i,14,t.bas?`#ff3a45`:`#ffffff`,1.4);for(let a=0;a<40*e.q.dens;a++){let a=G(6.28),o=G(t.r),s=t.bas?.3:1.6;e.add.met(n+Math.cos(a)*o,r+s,i+Math.sin(a)*o,Math.cos(t.a)*40,0,Math.sin(t.a)*40,{k:1,r:.025,vie:.2,c:t.bas?[3,.4,.4]:[2.5,2.5,2.5],f:0})}},son(e){e.joue(`lame`,.9,null,.7),e.souffle(.8,null,800,8e3,.3,1.2)}}}},p2={n:`Pôle`,titre:`L'Aimant`,hp:98,vit:1,taille:.98,c:{base:`#e6e2ee`,accent:`#6b3fb5`,sombre:`#17141f`,metal:`#a7a4b4`,lumiere:`#c08bff`,bleu:`#2a6bff`,rouge:`#ff3b3b`},e:`#b47bff`,tir:{n:`Rivets`,d:`Des rivets qui courbent un peu vers la cible.`,cad:.27,projectile:`rivet`,matiere:[`cran`,1700],son(e,t,n){e.corps(t*.5,n,900,140,.09,`sawtooth`,.6),e.joue(`metalP`,t*.5,n,1.7)}},a1:{n:`Deux pôles`,cd:7,i:`poles`,d:`Pose un pôle, puis l'autre, sur un mur ou un robot : les deux se rejoignent violemment.`,joue(e,t){e.poles.some(e=>e.id===t.id)?(t.c1=this.cd,e.agit(t,`pole`,{c:1})):(e.agit(t,`pole`,{c:0}),t.c1=.35)}},a2:{n:`Inversion`,cd:9,i:`inversion`,d:`Pendant une seconde, tout tir qui arrive repart vers son tireur.`},ter:{jp:`大磁界`,ro:`Daijikai`,n:`Le Grand Aimant`,d:`La polarité bascule : tout le monde est soulevé, puis plaqué au sol.`,contre:`Esquive au moment de l'éclair.`,glsl:`
float dipole(vec2 p,float s){
  vec2 a=p-vec2(s,0),b=p+vec2(s,0);
  return atan(a.y,a.x)-atan(b.y,b.x);
}`,ciel:`vec3 c=vec3(.018,.010,.040);
      vec2 p=vec2(atan(d.x,-d.z),d.y*1.6-.25);
      float f=dipole(p,1.);
      float l=pow(.5+.5*cos(f*14.+t*.7),10.);
      vec3 q=mix(vec3(1.1,.12,.16),vec3(.10,.30,1.3),smoothstep(-1.,1.,-p.x));
      c+=l*q*.5*exp(-abs(p.y)*.7);
      c+=q*.05/(.03+min(dot(p-vec2(1,0),p-vec2(1,0)),dot(p+vec2(1,0),p+vec2(1,0))));
      c+=step(.997,h21(floor(d.xy*90.)))*.4;
      return c;`,dom:`float f=dipole(P.xz*.16,1.);
      float l=pow(.5+.5*cos(f*18.-t*1.2),6.);
      vec3 q=mix(vec3(1.,.12,.16),vec3(.12,.32,1.3),smoothstep(-5.,5.,-P.x));
      float gr=mix(.5,h21(floor(P.xz*7.)),clamp(1.4-fwidth(P.x+P.z)*7.,0.,1.));
      vec3 c=vec3(.03,.024,.05)*(.5+occ)+l*q*(.18+.35*gr)*exp(-d*.02);
      return c+q*.03;`,zone:`bascule`,lampe:60,pas(e,t,n,r){t.n=2.3,r({y0:`bascule`,x:t.x,y:t.y,z:t.z,r:t.r,tel:.7,life:1.5,d:17})},prise:[`pole-42`,0,1],voix({s:e,ret:t,osc:n,sor:r}){for(let[i,a]of[[.013,.31],[.021,.47]]){let[o,s]=t(i,.6);n(`sine`,a*9,.0035,o.delayTime),e.connect(o),s.connect(r)}return{gain:.8}},decor({g:e,r:t,M:n,mk:r,cer:i,G:a,fusion:o}){for(let[e,i,s]of[[`#1c46b8`,`#0c2a90`,1],[`#b81c1c`,`#900c0c`,-1]])r(o([a.b(4,13,4,0,6.5,0),a.b(4.6,1,4.6,0,13,0)]),n(e,.4,.3,i),7,(e,n)=>{let r=(s>0?0:Math.PI)+(n-3)*.42;e.position.set(Math.cos(r)*32,0,Math.sin(r)*32),e.rotation.y=-r,e.scale.y=.6+t()*.9});e.a=r(new rd(.5,0),n(`#8a8794`,1,.3),120,(e,n)=>{i(e,n,120,16,50,t()*22),e.rotation.set(t()*6,t()*6,0),e.scale.setScalar(.3+t()*1.8)})}},corps:{ep:.285,ha:.122,deploie:[2.95,.1,.12,.1,.1,.45]},icones:{poles:`<path d="M5 4v8a7 7 0 0 0 14 0V4h-4.5v8a2.5 2.5 0 0 1-5 0V4zM5 8h4.5M14.5 8H19"/>`,inversion:`<path d="M4 8h13l-4-4M20 16H7l4 4"/>`,tir:`<path d="M4 8h5v8H4zM9 12h11M16.5 8.5 20 12l-3.5 3.5"/>`},mort:{rivet:`aux rivets`,poles:`entre deux pôles`},bot:{vtir:52,a2:e=>e<16},aura(e,t){if(!(t.renv>0))return;let[n,r,i]=by(t.yaw,t.pitch);e.add.met(t.x+n*.9,t.y+1.2+r*.9,t.z+i*.9,0,0,0,{k:3,r:.9+Math.random()*.2,vie:.07,c:[1.2,.6,2.4],a:.5})},image(e,t){for(let n of t.poles){let r=n.sur!=null&&t.J.get(n.sur),i=r?r.x:n.x,a=r?r.y+xv(r):n.y,o=r?r.z:n.z;if(Math.random()<.6&&e.lueur(i,a,o,.45,n.c?`#ff3b3b`:`#2a6bff`,.1,2),Math.random()<.4){let t=G(6.28);e.add.met(i+Math.cos(t),a+G(-.6,.6),o+Math.sin(t),-Math.cos(t)*4,0,-Math.sin(t)*4,{k:1,r:.02,vie:.2,c:n.c?[2.4,.3,.3]:[.3,.7,2.6]})}}},actions:{pole:{pose:Ty.avant,faire(e,t,n){return e.tire(t,`pole`,n,{lat:n.c?.3:-.3,c:n.c}),{c:n.c}},son(e,t,n){e.corps(.6,n,300,760,.16,`square`,.5),e.joue(`metalM`,.5,n,1.3)}},inversion:{pose:Ty.large,faire(e,t){t.renv=1.1},son(e,t,n){e.corps(.6,n,700,90,.5,`sawtooth`,.8),e.souffle(.5,n,4e3,500,.5,3)}}},recus:{joint(e,t){e.poles=e.poles.filter(e=>e.id!==t.id),e.fxp({t:`joint`,a:t.a,b:t.b})}},evenements:{colle(e,{X:t,A:n}){n.joue(`metalL`,.6,e,1.4),t.gerbe(e.x,e.y,e.z,8,e.c?[1,.2,.2]:[.2,.4,1],5)},joint(e,{X:t,A:n}){let[r,i]=[e.a,e.b];for(let e=0;e<24;e++){let n=e/24,a=r[0]+(i[0]-r[0])*n,o=r[1]+(i[1]-r[1])*n,s=r[2]+(i[2]-r[2])*n;t.lueur(a,o,s,.3,n<.5?`#2a6bff`:`#ff3b3b`,.3),t.gerbe(a,o,s,1,[.8,.4,1],4)}let a={x:(r[0]+i[0])/2,y:(r[1]+i[1])/2,z:(r[2]+i[2])/2};t.flash(a.x,a.y,a.z,8,`#b47bff`,3,.3),n.corps(1,a,90,420,.18,`sawtooth`,.8),n.joue(`metalL`,1,a,.6),n.corps(.9,a,160,26,.5)},renvoi(e,{X:t,A:n,P:r}){n.joue(`plaqueP`,.8,r,1.8),n.corps(.4,r,500,1600,.08,`square`,.5),t.lueur(r.x,r.y+1.3,r.z,1.2,`#b47bff`,.15)}},tirs:{rivet:{v:52,d:6.6,r:.3,vie:.9,guide:1.6,couleur:`#b98aff`,trainee:[[1,.4,2],.055],trait:[1.1,.5,2.2],forme:({E:e})=>[new au(.07,.16,3,8).rotateX(Math.PI/2),e(`#b98aff`,2.2)]},pole:{v:48,d:4,r:.4,vie:.9,contact:function(e,t,n,r){let i={id:t.id,c:n.c,sur:r?.id??null,x:n.x,y:n.y,z:n.z,t:0},a=e.poles.find(e=>e.id===t.id);if(e.fxp({t:`colle`,c:n.c,x:n.x,y:n.y,z:n.z}),!a){e.poles.push(i);return}if(e.poles.push(i),!e.auth)return;let o=t=>{let n=t.sur!=null&&e.J.get(t.sur);return n&&!n.mort?[n.x,n.y+xv(n),n.z]:[t.x,t.y,t.z]},s=o(a),c=o(i),l=(n,r,o)=>{let s=n.sur!=null&&e.J.get(n.sur);if(!s||s.mort)return;let c=[o[0]-r[0],o[1]-r[1],o[2]-r[2]],l=Math.max(1,W(...c));e.blesse(s,a.sur!=null&&i.sur!=null&&a.sur!==i.sur?25:27,t.id,`poles`,{fort:1})&&e.impulsion(s,c[0]/l*23,c[1]/l*20+3,c[2]/l*23,1)};if(a.sur===i.sur&&i.sur!=null){let n=e.J.get(i.sur);n&&(e.blesse(n,20,t.id,`poles`),e.impulsion(n,0,8,0))}else l(a,s,c),l(i,c,s);e.dit({k:`joint`,id:t.id,a:s,b:c})},couleur:`#c9a6ff`,trainee:e=>[e.c?[2.2,.3,.3]:[.2,.6,2.4],.1],trait:e=>e.c?[2.4,.3,.3]:[.2,.6,2.6],teinte:e=>e.c?`#ff3b3b`:`#2a6bff`,marque:null,forme:({E:e})=>[new rd(.2,2),e(`#ffffff`,2)]}},zones:{bascule:{frappe(e,t,n,r,i){i(n,1)&&(e.impulsion(n,0,12,0,1),n.chute=.42)},danger:a2,alerte:(e,t)=>t&&[`Bascule : esquive !`,.8],cree:(e,t,n,r,i)=>s2(e,t,n,`#b47bff`,i),eclate(e,t,n){let{x:r,y:i,z:a}=t;e.flash(r,i+5,a,20,`#b47bff`,3,.3);for(let t of n.J.values())if(!t.mort)for(let n=0;n<16*e.q.dens;n++)e.add.met(t.x+G(-1,1),t.y+G(2),t.z+G(-1,1),0,G(8,20),0,{k:1,r:.03,vie:.4,c:n%2?[2.4,.3,.3]:[.3,.7,2.6],f:1})},son(e){e.corps(.9,null,60,340,.4,`sawtooth`,1),e.corps(.9,null,300,28,.8)}}}};function m2(e,t,n,r){if(!e.auth)return;let[i,a,o]=by(n.w,n.q),s=null,c=9;e.autour(t.x+i*1.8,t.y+(t.pl?.5:1.2)+a*1.8,t.z+o*1.8,r>1?2.8:2.4,(n,r)=>{e.ennemi(t,n)&&r<c&&my(t,n,1)&&(c=r,s=n)},t),s&&e.blesse(s,19.5*r,t.id,r>1?`parfait`:`poing`,{fort:r>1})&&(e.impulsion(s,i*6*r,2.5*r,o*6*r),r>1&&e.dit({k:`ral`,f:.12,d:.16}))}var h2=(e,t)=>{e.joue(`poing`,.9,t),e.joue(`metalL`,.7,t,.8)},g2={n:`Piston`,titre:`Le Cogneur`,hp:142,vit:1.05,taille:1.06,c:{base:`#c96a12`,accent:`#2b2d30`,sombre:`#17181a`,metal:`#8d9296`,lumiere:`#ffd24a`},e:`#ffb12e`,tir:{n:`Coups de piston`,d:`Des poings énormes. Réappuie pile quand l'anneau se ferme : Frappe parfaite.`,cad:.46,recul:.5,contact:1,matiere:[`brun`,420],rythme:{parfait:`parfait`,debut:.38,fin:.56,max:.75,montre:.6},lance:(e,t,n)=>m2(e,t,n,1),son(e,t,n){e.souffle(t*.9,n,700,160,.14,.8,`lowpass`),e.joue(`clic`,t*.5,n,.8)}},a1:{n:`Poing-grappin`,cd:6,i:`grappin`,d:`Ton poing part et te tire jusqu'à ce qu'il touche.`},a2:{n:`Onde de choc`,cd:8,i:`onde`,d:`Tu frappes le sol et tout le monde décolle.`},ter:{jp:`鋼鉄の大圧搾`,ro:`Kōtetsu no daiassaku`,n:`La Grande Presse`,d:`D'énormes presses tombent là où sont les adversaires.`,contre:`Sors du cercle avant la chute.`,ciel:`vec3 c=mix(vec3(.10,.045,.012),vec3(.012,.012,.015),smoothstep(-.05,.5,d.y));
      vec2 p=d.xz/(abs(d.y)+.25);
      vec2 g=abs(fract(p*1.3)-.5);
      c+=smoothstep(.47,.49,max(g.x,g.y))*vec3(.10,.09,.08);
      c+=vec3(1.,.42,.08)*exp(-abs(d.y+.02)*16.)*.45*(.8+.2*sin(t*3.));
      c+=step(.985,h21(floor(p*7.)))*vec3(1.,.5,.1)*.35;
      return c;`,dom:`vec2 g=abs(fract(p*.42)-.5);
      float j=smoothstep(.45,.475,max(g.x,g.y));
      vec2 v=abs(fract(p*.42)-.5)-.40;
      float riv=1.-smoothstep(.02,.03,length(v));
      vec3 c=vec3(.075,.072,.07)*(.45+.8*occ)*(.75+.5*fbm(p*1.7));
      c=mix(c,vec3(.55,.19,.03)*(.7+.5*sin(t*2.+floor(p.x*.42)*2.)),j*.75);
      return c+riv*.10;`,zone:`presse`,lampe:90,pas(e,t,n,r){t.n=1.15;for(let e of n){let t={x:_y(e.x+e.vx*.35,-Sv.x+1,Sv.x-1),z:_y(e.z+e.vz*.35,-Sv.z+1,Sv.z-1)};r({y0:`presse`,x:t.x,y:uy(t.x,t.z,e.y+.4)[0],z:t.z,r:2.3,tel:.8,life:1.35,d:21})}},prise:[`piston-6`,0,1.06],voix({c:e,F:t,ch:n,plus:r}){n(t(`lowshelf`,260,8));let i=e.createWaveShaper();return i.curve=Float32Array.from({length:257},(e,t)=>Math.tanh((t/128-1)*2.4)),n(i),r(.028,.35,.35),{rate:.82,gain:.95}},decor({g:e,r:t,M:n,mk:r,cer:i,G:a,gd:o}){e.p=r(o.presse,n(`#4a4641`,.9,.4),30,(e,n)=>{i(e,n,30,21,48),e.scale.setScalar(2+t()*2)}),e.pp=[];let s=new dr;for(let n=0;n<30;n++)e.p.getMatrixAt(n,s),e.pp.push([s.elements[12],s.elements[14],s.elements[0],t()*6]);r(a.b(5,24,5,0,12,0),n(`#2a2725`,.85,.5),18,(e,t)=>i(e,t,18,50,62)),r(a.b(.5,24,.5,0,12,0),new ls({color:new H(2.4,.9,.15)}),18,(e,t)=>i(e,t,18,44,48)),e.chaque=t=>{let n=new dr;e.pp.forEach(([r,i,a,o],s)=>{let c=Math.max(0,Math.sin(t*1.6+o))**.4*9;n.makeScale(a,a,a).setPosition(r,c,i),e.p.setMatrixAt(s,n)}),e.p.instanceMatrix.needsUpdate=!0}}},corps:{ep:.378,ha:.141,deploie:[.95,.1,.25,.95,.1,.25],elan:.55,repos:[.55,1.25],tir(e,t,n){n&&(e.x+=+t,e.a-=t*1.2)},vue(e){e.x=.62,e.a=1.2},vueTir(e,t,n,r){if(!n)return;let i=Math.sin(Math.min(1,t.anT/.2)*Math.PI);e.x+=i*.95,e.a-=i*1.05,e.y+=r*i*.28}},icones:{grappin:`<path d="M3 21l8-8M11 7.5 16.5 13M9 11c-1-4 2-8 6-8M13 15c4 1 8-2 8-6M12.5 11.5 17 7"/>`,onde:`<path d="M12 3v9M8.5 8.5 12 12l3.5-3.5M7 16.5c1.5-1.5 8.5-1.5 10 0M3 20.5c3-3.5 15-3.5 18 0"/>`,tir:`<path d="M4 8h9a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4H4zM8 8v4M12 8v4M20 7v10"/>`},mort:{poing:`au poing`,parfait:`par une Frappe parfaite`,grappin:`au grappin`,onde:`par l'Onde de choc`},bot:{approche:1.8,colle:1,portee:3.4,a1:e=>e<20&&e>3,coup(e,t,{pret:n,dist:r,L:i}){n&&e.coupT>.42&&e.coupT<.5&&r<3.4&&G()<i.tech*.09&&t.np++}},objets:({G:e,M:t,fusion:n})=>({presse:n([e.c(1,1.1,40).translate(0,.55,0),e.c(.86,.3,40).translate(0,1.25,0),e.c(.42,16,24).translate(0,9.3,0),...[0,1,2,3,4,5].map(t=>e.c(.09,.3,8).translate(Math.cos(t*1.047)*.68,1.45,Math.sin(t*1.047)*.68))]),mPresse:t(`#5b5751`,.9,.38)}),actions:{parfait:{tir:1,faire:(e,t,n)=>m2(e,t,n,2.1),image(e,{vue:t,m:n}){n&&(t.ab=1)}},grappin:{pose:Ty.avant,faire(e,t,n){e.tire(t,`poing`,n,{})},son(e,t,n){e.joue(`metalL`,.7,n,.7),e.souffle(.8,n,300,1800,.4,.8)}},onde:{pose:{corps(e,t){e.x=2.6-t.anT*7,e.a=.3},vue(e,t){e.x=2-Math.min(1,t.anT*5)*1.5,e.a=.7}},faire:(e,t)=>e2(e,t,`onde`,{r:6,d:26,pousse:5,haut:11,garde:1}),image(e,t){let{X:n,P:r,vue:i}=t,a=o2(e,t,e=>n.lance(`tole`,r.x,e+.2,r.z,10,7,{p:{s:.11,c:`#b9a68a`}}),.3,2);for(let e=0;e<6;e++){let t=e*1.047+Math.random();n.marque(r.x+Math.cos(t)*1.4,a,r.z+Math.sin(t)*1.4,0,1,0,1.1,1,t,i.t)}},son(e,t){e.corps(1.1,t,120,22,.7),e.joue(`pierre`,1,t,.6),e.joue(`metalL`,.7,t,.5),e.souffle(.7,t,1200,80,.6,.5,`lowpass`)}}},coups:{poing:{son:h2},parfait:{son(e,t){h2(e,t),e.corps(1,t,210,26,.5,`sine`),e.souffle(.8,t,7e3,200,.35,.6),e.corps(.4,t,2600,90,.16,`sawtooth`,1.5)},image(e,{X:t,vue:n}){t.flash(e.x,e.y,e.z,8,`#ffd24a`,4,.25),t.anneau(e.x,e.y,e.z,2.6,`#ffd24a`,.3,3);for(let r=0;r<26*n.q.dens;r++){let n=Math.random()*6.28,i=Math.random()*6.28;t[r%3?`add`:`nor`].met(e.x,e.y,e.z,Math.cos(n)*16,Math.sin(i)*12,Math.sin(n)*16,{k:1,r:.07,vie:.35,c:r%3?[4,2.2,.3]:[.01,.01,.01],f:3})}}}},tirs:{poing:{v:46,d:19,r:.55,vie:.5,contact(e,t,n,r){!r&&t.own&&(t.tirePar={x:n.x,y:n.y,z:n.z,t:.8})},frappe(e,t,n,r){e.blesse(r,n.d,n.id,`grappin`)&&e.impulsion(r,0,4,0),t.own&&(t.tirePar={x:r.x,y:r.y+.6,z:r.z,t:.7})},couleur:`#ffb347`,trainee:[[1.8,.8,.2],.22],trait:[1.8,.8,.2],forme:({G:e,M:t,fusion:n})=>[n([e.b(.42,.38,.42),e.b(.46,.14,.12,0,0,-.22),e.c(.1,.7,10).rotateX(Math.PI/2).translate(0,0,.5)]),t(`#d9780f`,.5,.4)],tourne:(e,t,n)=>e.rotateZ(n*6),sonAvant:(e,t)=>e.joue(`metalM`,.6,t,.8)}},zones:{presse:{secoue:1,partout:1,frappe(e,t,n,r,i){r<t.r+.25&&Math.abs(n.y-t.y)<6&&i(n,1)&&e.impulsion(n,0,-8,0,0)},danger:r2,cree(e,t,n,r,i){s2(e,t,n,r,i),t.p=i(e.gd.presse,e.gd.mPresse,n.r*.96,1,n.r*.96,16)},anime(e,t,n,{tel:r,u:i,ap:a}){t.p.position.y=n.t<r?15-15*Math.max(0,(i-.82)/.18)**2:Math.max(0,a-.25)*34},eclate(e,t){let{x:n,y:r,z:i}=t;e.onde(n,r,i,5,`#ffb12e`,.5),e.lance(`tole`,n,r+.3,i,8,7,{p:()=>({s:G(.08,.2)})}),e.anneau(n,r+.2,i,4,`#ffb12e`,.4,2),e.fumee(n,r+.2,i,14,[.45,.4,.35],1.2,4,1),e.gerbe(n,r+.2,i,26,[1,.6,.2],11,{ny:.3}),e.flash(n,r+1,i,7,`#ffb12e`,2.5)},son(e,t){e.corps(1,t,110,24,.5),e.joue(`metalL`,1,t,.5),e.joue(`plaqueL`,.8,t,.6)}}}},_2=`float f=fract(sin(dot(floor(w.xz*5.),vec2(12.98,78.2)))*43758.5);k=(1.-smoothstep(.96,1.,r))*(.02+u*.13*step(f,u*.8)+.25*smoothstep(.93,.97,r));`,v2=(e,t,n,r,i)=>{t.d=i(e.gd.disque,e.sol(r,_2),n.r,1,n.r)},y2={n:`Givre`,titre:`Le Glacial`,hp:116,vit:.96,taille:1.03,c:{base:`#dff1f6`,accent:`#3f7f96`,sombre:`#122027`,metal:`#9db4bd`,lumiere:`#9ff2ff`,glace:`#8fdcf0`},e:`#9ff2ff`,tir:{n:`Glaçons`,d:`Des pointes de glace qui ralentissent la cible.`,cad:.3,projectile:`glacon`,matiere:[`crepite`,5200],son(e,t,n){yy(()=>e.joue(`verreP`,t*.6,n,1.7),()=>e.joue(`neige`,t*.8,n,1.5),()=>e.joue(`verre`,t*.4,n,1.9)),e.souffle(t*.5,n,6200,2400,.1,2)}},a1:{n:`Blizzard`,cd:9,i:`blizzard`,d:`Un nuage glacé sur l'endroit visé : il blesse et ralentit.`},a2:{n:`Armure de glace`,cd:11,i:`armure`,d:`Deux secondes presque intouchable, puis la glace explose autour de toi.`},ter:{jp:`絶対零度`,ro:`Zettai reido`,n:`Le Zéro Absolu`,d:`Tout ce qui s'arrête gèle sur place.`,contre:`Ne t'arrête jamais de bouger.`,ciel:`float y=abs(d.y);
      vec3 c=mix(vec3(.24,.42,.55),vec3(.012,.04,.11),pow(y,.45));
      vec2 p=d.xz/(y+.22);
      for(int i=0;i<3;i++){
        float f=float(i),w=p.y*.5+sin(p.x*.7+f*2.+t*.15)*.7+fbm(p*.6+f*3.)*1.2-f*.9;
        c+=exp(-abs(w)*5.)*mix(vec3(.05,.9,.7),vec3(.25,.35,1.),f*.5)*.45*smoothstep(.05,.4,d.y);
      }
      float hl=.05+.16*fbm(vec2(atan(d.x,d.z)*4.,5.))*(.6+.4*vn(vec2(atan(d.x,d.z)*26.,1.)));
      vec3 m=mix(vec3(.30,.46,.58),vec3(.85,.95,1.),step(.5,vn(vec2(atan(d.x,d.z)*40.,d.y*34.))));
      c=mix(m,c,smoothstep(hl,hl+.005,d.y));
      return c+step(.997,h21(floor(p*40.)))*step(.3,d.y)*.5;`,dom:`vec3 r=reflect(-V,N);
      r.y=abs(r.y);
      float a=abs(fbm(p*.5)-.47),b=abs(fbm(p*1.3+9.)-.47),bl=clamp(1.3-fwidth(p.x+p.y)*4.,0.,1.);
      float fi=(1.-smoothstep(.0,.012,a))*.9+(1.-smoothstep(.0,.012,b))*.4*bl;
      vec3 c=mix(vec3(.02,.09,.16),vec3(.08,.24,.34),fbm(p*.35+3.))*(.35+.65*occ);
      c+=ciel(6,normalize(r),t)*(.10+.35*pow(1.-max(dot(N,V),0.),4.));
      c+=fi*vec3(.26,.52,.62);
      return c+smoothstep(.55,.8,vn(p*.8+20.))*.09;`,zone:`fige`,lampe:95,pas(e,t,n,r){t.n=1.3,r({y0:`fige`,x:t.x,y:t.y,z:t.z,r:t.r,tel:.85,life:1.25,d:17})},prise:[`givre-42`,0,1.06],voix({F:e,ch:t,plus:n}){return t(e(`highpass`,210),e(`highshelf`,4200,9)),n(.09,.4,.55),n(.143,.3,.5),{rate:.97}},decor({g:e,r:t,M:n,mk:r,cer:i,fusion:a}){r(a([0,1,2,3,4].map(e=>{let t=5+e*37%5*1.7,n=e*1.257;return new su(0,.75,t,6).translate(0,t/2,0).rotateZ(e?.42:0).rotateY(n)})),n(`#bfe9f7`,.15,.07,`#123c4e`),40,(e,n)=>{i(e,n,40,18,58),e.rotation.y=t()*6,e.scale.setScalar(.5+t()*1.5)}),e.a=r(new ad(.5).scale(1,1.8,1),n(`#e6faff`,.2,.05,`#1f5a70`),90,(e,n)=>{i(e,n,90,16,50,2+t()*20),e.rotation.set(t()*6,t()*6,0),e.scale.setScalar(.2+t()*.9)})}},corps:{ep:.336,ha:.1325,deploie:[.6,.15,1.35,.6,.15,1.35]},icones:{blizzard:`<path d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17M9.5 3.5 12 6l2.5-2.5M9.5 20.5 12 18l2.5 2.5"/>`,armure:`<path d="M12 2 4 7v10l8 5 8-5V7zM12 2v20M4 7l8 5 8-5"/>`,tir:`<path d="M21 3 8 9l7 7zM8 9l-5 12 12-5"/>`},mort:{glacon:`aux glaçons`,blizzard:`dans le Blizzard`,armure:`par l'Armure de glace`},bot:{vtir:52},pas(e,t,n){t.arm>0&&(t.arm-=n)<=0&&!t.mort&&(e.fxp({t:`brisarm`,id:t.id,x:t.x,y:t.y,z:t.z}),e.auth&&e.autour(t.x,t.y+.9,t.z,3.8,(n,r)=>{e.ennemi(t,n)&&my(t,n,1)&&e.blesse(n,18,t.id,`armure`,{fort:1})&&e.dit({k:`gel`,id:n.id,t:1.2})}))},armure(e,t,n){if(t.arm>0){if(Math.random()<.7){let n=Math.random()*6.28;e.add.met(t.x+Math.cos(n)*.7,t.y+Math.random()*1.7,t.z+Math.sin(n)*.7,t.vx,.5,t.vz,{k:4,r:.08,vie:.25,c:[1,2,2.4]})}n?e.flash(t.x,t.y+1,t.z,3,`#9ff2ff`,.5,.05):e.add.met(t.x,t.y+.9,t.z,0,0,0,{k:3,r:1.15,vie:.06,c:[.5,1.3,1.6],a:.5})}},actions:{blizzard:{pose:Ty.avant,faire(e,t,n){let r=e.vise(t,n,22);return e.zone(t,{y0:`blizzard`,x:r.x,y:Cy(r),z:r.z,r:3.7,tel:.25,life:3.3,d:3.4,tick:.3}),{q:r}},son(e,t){e.souffle(1,t,700,3800,2.6,.8,`bandpass`,.4),e.joue(`verreL`,.7,t,.8);for(let n=0;n<5;n++)e.joue(`neige`,.5,t,G(.7,1.4),{dans:n*G(.2,.5)})}},armure:{pose:Ty.large,faire(e,t){t.arm=2},image(e,{X:t,P:n,e:r}){t.dome(n.x,n.y+.9,n.z,1.9,r,.5),t.anneau(n.x,n.y+.9,n.z,1.6,r,.3,2.4),t.gerbe(n.x,n.y+1,n.z,18,[.6,.95,1],5),t.fumee(n.x,n.y+.4,n.z,6,[.8,.93,1],.9,2,.8,.3)},son(e,t,n){e.joue(`verreL`,.9,n,.6);for(let t=0;t<4;t++)e.joue(`neige`,.7,n,G(.8,1.3),{dans:t*.06})}}},evenements:{brisarm(e,{X:t,A:n,vue:r,m:i}){n.joue(`verreL`,1,i?null:e,.8),n.joue(`verre`,.8,e,.7),n.grain(.8,e,`crepite`,.4,4800,{g:12}),t.anneau(e.x,e.y+.9,e.z,3.8,`#9ff2ff`,.35,2.6),t.flash(e.x,e.y+1,e.z,7,`#9ff2ff`,3,.25),t.gerbe(e.x,e.y+.9,e.z,40,[.6,.95,1],13),i&&r.secoue(.4)}},tirs:{glacon:{v:52,d:9.7,r:.32,vie:.9,gel:.8,couleur:`#9ff2ff`,trainee:[[.5,1.5,2],.06],trait:[.6,1.7,2.1],forme:()=>[new ad(.12).scale(.55,.55,3.4),new xd({color:`#bfefff`,metalness:.1,roughness:.05,emissive:`#3fa9c9`,emissiveIntensity:.9}),60],impact(e,t){for(let n=0;n<6*e.q.dens;n++)e.nor.met(t.x,t.y,t.z,G(-3,3)+(t.nx||0)*2,G(1,4),G(-3,3)+(t.nz||0)*2,{k:4,r:G(.03,.08),vie:.5,c:[.6,.9,1],a:.9,g:12})},son:(e,t)=>e.joue(`verreP`,.3,t,1.8)}},zones:{blizzard:{dedans:(e,t,n)=>Math.abs(n.y-t.y)<3.2,tick:(e,t)=>e.dit({k:`gel`,id:t.id,t:.7}),danger:r2,cree:v2,anime(e,t,n){for(let t=0;t<6*e.q.dens;t++){let t=G(6.28),r=Math.sqrt(G())*n.r;e.add.met(n.x+Math.cos(t)*r,n.y+G(.1,2.8),n.z+Math.sin(t)*r,-Math.sin(t)*9,G(-1,1),Math.cos(t)*9,{k:1,r:.018,vie:.3,c:[1.1,1.9,2.2],f:0})}Math.random()<.5*e.q.dens&&e.fumee(n.x+G(-2.5,2.5),n.y+G(.3,1.6),n.z+G(-2.5,2.5),1,[.75,.88,.95],1.6,.8,1,.22)}},fige:{frappe(e,t,n,r,i){W(n.vx,n.vy,n.vz)<3&&i(n,1)&&e.dit({k:`gel`,id:n.id,t:1})},danger(e,t,{S:n,L:r,i}){if(e.t>.3&&e.t<e.tel&&W(t.vx,t.vz)<3.5&&G()<r.tech*.5)return t.ground&&(i.saut=!0),[Math.sin(n.t*2+t.id),Math.cos(n.t*2+t.id)]},alerte:(e,t)=>t&&[`Bouge !`,.9],cree:v2,eclate(e,t){let{x:n,y:r,z:i}=t;e.onde(n,r,i,t.r,`#9ff2ff`,.6),e.flash(n,r+3,i,18,`#9ff2ff`,1.1,.3);for(let a=0;a<60*e.q.dens;a++){let a=G(6.28),o=Math.sqrt(G())*t.r;e.add.met(n+Math.cos(a)*o,r+.1,i+Math.sin(a)*o,0,G(6,13),0,{k:1,r:.035,vie:.35,c:[1,2.2,2.6],g:10})}},son(e){e.joue(`verreL`,.9,null,G(.5,.8)),e.grain(.8,null,`crepite`,.5,5200,{g:14})}}}},b2=(e,t,n)=>{e.grain(1.2,n?null:t,`cran`,.4,4200,{g:14}),e.corps(1,t,170,24,.8,`sine`,.3),e.souffle(1,t,7e3,120,1.1,.5,`lowpass`)},x2={n:`Bobine`,titre:`L'Électrique`,hp:98,vit:1.05,taille:.97,c:{base:`#2d3038`,accent:`#c4722e`,sombre:`#121319`,metal:`#b9bec6`,lumiere:`#f4f04a`},e:`#f4f04a`,tir:{n:`Arcs`,d:`Un éclair très rapide qui saute sur l'adversaire d'à côté.`,cad:.23,projectile:`arc`,matiere:[`cran`,4200],son(e,t,n){e.joue(`zap`,t*.28,n,G(1.2,2.2)),e.corps(t*.3,n,1900,160,.06,`sawtooth`,1.4)}},a1:{n:`Foudre`,cd:8,i:`foudre`,d:`La foudre tombe sur l'endroit visé.`},a2:{n:`Saut d'arc`,cd:6,i:`arcsaut`,d:`Tu disparais et tu réapparais plus loin, là où tu regardes.`},ter:{jp:`雷の檻`,ro:`Kaminari no ori`,n:`La Cage de Foudre`,d:`L'orage frappe partout, sauf dans un cercle qui change de place.`,contre:`Cours dans le cercle clair.`,ciel:`vec2 p=d.xz/(abs(d.y)+.2);
      float f=fbm(p*.8+t*.06),g=fbm(p*2.1-t*.1);
      vec3 c=mix(vec3(.018,.020,.045),vec3(.13,.13,.20),f*g*2.2);
      c+=vec3(.55,.50,.22)*exp(-abs(d.y)*9.)*.35;
      float a=atan(d.x,d.z)*2.2;
      for(int i=0;i<3;i++){
        float s=floor(t*.55+float(i)*.37),q=fract(t*.55+float(i)*.37),x=h21(vec2(s,i))*13.8-6.9,w=a-x-(fbm(vec2(d.y*7.,s))-.5)*1.1;
        c+=vec3(2.4,2.2,1.)*exp(-abs(w)*(38.+d.y*40.))*exp(-q*7.)*smoothstep(0.,.05,d.y);
        c+=vec3(.5,.46,.3)*exp(-abs(a-x)*1.4)*exp(-q*5.)*f*.5;
      }
      return c;`,dom:`vec2 g=abs(fract(p*.35)-.5);
      float j=smoothstep(.47,.49,max(g.x,g.y));
      vec3 c=vec3(.055,.056,.075)*(.5+.8*occ)*(.7+.6*fbm(p*2.));
      vec2 id=floor(p*.35);
      float tour=length(fract(p*.35)-.5),on=step(.62,h21(id+floor(t*.8)));
      for(int i=0;i<3;i++)c+=tr_(tour-.12-float(i)*.08,.008)*mix(vec3(.45,.19,.06),vec3(2.,1.8,.5),on);
      return c+j*vec3(.30,.13,.04)*(1.+on);`,zone:`cage`,lampe:80,pas(e,t,n,r){let i=e.rnd;t.n=1.75;let a=i()*6.28,o=i()*t.r*.55;r({y0:`cage`,x:_y(t.x+Math.cos(a)*o,-Sv.x+2,Sv.x-2),y:t.y,z:_y(t.z+Math.sin(a)*o,-Sv.z+2,Sv.z-2),r:3.3,tel:1.2,life:1.6,d:17})},prise:[`bobine-6`,0,1],voix({c:e,F:t,osc:n,ch:r}){let i=e.createGain();i.gain.value=.66,n(`square`,47,.34,i.gain),n(`sawtooth`,7.3,.12,i.gain),r(i,t(`peaking`,2400,8,2))},decor({g:e,r:t,M:n,mk:r,cer:i,X:a,G:o,fusion:s}){let c=[o.c(2.2,.7,24).translate(0,.35,0),o.c(.75,9,20).translate(0,5,0),new ud(2.1,.62,12,36).rotateX(Math.PI/2).translate(0,9.8,0),new cd(.7,20,14).translate(0,10.6,0)];for(let e=0;e<16;e++)c.push(new ud(.84,.07,6,24).rotateX(Math.PI/2).translate(0,1.2+e*.5,0));r(s(c),n(`#a8612c`,.95,.28),16,(e,n)=>{i(e,n,16,20,46),e.scale.setScalar(.7+t()*.8)}),e.tours=[];let l=new dr,u=e.children[0];for(let t=0;t<16;t++)u.getMatrixAt(t,l),e.tours.push([l.elements[12],9.8*l.elements[5],l.elements[14]]);r(o.b(.16,.16,34,0,0,0),n(`#24262e`,.8,.5),14,(e,n)=>{i(e,n,14,24,50,12+t()*9),e.rotation.y=t()*6}),e.chaque=(t,n)=>{if(Math.random()>=n*7)return;let r=e.tours[G(16)|0],i=e.tours[G(16)|0],o=a.decoG.position;r!==i&&Math.hypot(r[0]-i[0],r[2]-i[2])<30&&a.eclair([r[0]+o.x,r[1],r[2]+o.z],[i[0]+o.x,i[1],i[2]+o.z],[2.4,2.2,1],.09,.22)}}},corps:{ep:.27,ha:.11875,deploie:[3.05,.02,.08,.5,1.7,.4]},icones:{foudre:`<path d="M13.5 2 5 13.5h6L9.5 22 19 10h-6.5z"/>`,arcsaut:`<path d="M4 19c0-9 5-13 13-13M13 2l4 4-4 4M4 15v4M20 19h.01M16 19h.01M12 19h.01"/>`,tir:`<path d="M2 12h5l3-6 4 12 3-6h5"/>`},mort:{arc:`d'un arc électrique`,foudre:`par la Foudre`},bot:{vtir:92,a2:(e,t)=>e>9||t.hp<40},actions:{foudre:{pose:Ty.avant,faire(e,t,n){let r=e.vise(t,n,26);return e.zone(t,{y0:`foudre`,x:r.x,y:r.y,z:r.z,r:2.4,tel:.55,life:.95,d:30}),{q:r}},son(e,t){e.grain(.8,t,`cran`,.5,3200,{g:12}),e.corps(.4,t,90,900,.5,`sawtooth`,1.2)}},arcsaut:{pose:{corps(e,t,n){e.x=.3,e.a=2,e.z=n*-.2},vue:Ty.touche.vue},faire(e,t,n){let[r,i,a]=by(n.w,_y(n.q,-.6,.7)),o={x:t.x,y:t.y,z:t.z};if(t.own){let e=t.pl?vv:gv,n=t.pl?yv:_v;for(let o=0;o<28;o++){let o={x:t.x+r*.3,y:t.y+i*.3,z:t.z+a*.3},s=o.x,c=o.z,l=uy(s,c,o.y+.2)[0];if(o.y<l&&(o.y=l),o.y+e>dy(s,c,o.y+e*.6)||fy(o,n,e)&&W(o.x-s,o.z-c)>.02)break;t.x=s,t.y=o.y,t.z=c}t.vx=r*9,t.vz=a*9,t.vy=Math.max(1,i*7),t.ground=!1}return t.inv=.2,{de:o}},image(e,{X:t,vue:n,P:r,e:i,m:a}){t.eclair([e.de.x,e.de.y+.9,e.de.z],[r.x,r.y+.9,r.z],[3,2.7,1],.06,.25),t.lueur(e.de.x,e.de.y+.9,e.de.z,1.3,i,.2),t.gerbe(r.x,r.y+.9,r.z,16,[1,.9,.4],8),a&&(n.ab=.8,n.yl=void 0)},son(e,t,n){e.joue(`phase`,.5,n,G(.7,1.1)),e.grain(1,n,`cran`,.22,5e3)}}},recus:{arcs:(e,t)=>e.fxp({t:`arcs`,a:t.a,b:t.b})},evenements:{arcs(e,{X:t,A:n}){t.eclair(e.a,e.b,[3,2.7,1],.035,.16),n.grain(.5,{x:e.b[0],y:e.b[1],z:e.b[2]},`cran`,.16,4600)}},tirs:{arc:{v:92,d:10.6,r:.3,vie:.42,apres(e,t,n,r){let i=null,a=5;for(let n of e.vivants())if(n!==r&&e.ennemi(t,n)){let e=W(n.x-r.x,n.y-r.y,n.z-r.z);e<a&&my(r,n,1)&&(a=e,i=n)}i&&(e.dit({k:`arcs`,a:[r.x,r.y+xv(r),r.z].map(Sy),b:[i.x,i.y+xv(i),i.z].map(Sy)}),e.blesse(i,n.d*.55,n.id,`arc`))},couleur:`#fff27a`,trait:[2.6,2.4,.8],forme:({E:e})=>[new ad(.07).scale(.6,.6,9),e(`#fff27a`,3.2),60],impact(e,t){for(let n=0;n<3;n++)e.eclair([t.x,t.y,t.z],[t.x+G(-.9,.9),t.y+G(-.5,.9),t.z+G(-.9,.9)],[2.6,2.4,.9],.018,.1,0)},son:(e,t)=>e.grain(.35,t,`cran`,.12,5200)}},zones:{foudre:{partout:1,frappe:(e,t,n,r,i)=>n2(t,n,r)&&i(n,1),danger:r2,cree:(e,t,n,r,i)=>s2(e,t,n,r,i,c2(n)),anime(e,t,n,{tel:r}){n.t<r&&Math.random()<.6&&e.eclair([n.x+G(-n.r,n.r),n.y+5,n.z+G(-n.r,n.r)],[n.x+G(-1,1),n.y+.1,n.z+G(-1,1)],[1,.9,.35],.012,.08,0)},eclate(e,t,n,r){let{x:i,y:a,z:o}=t;e.onde(i,uy(i,o,a+.3)[0],o,t.r*1.6,`#f4f04a`,.45),e.colonne(i,a-.3,o,1.1,14,`#fff2a0`,.35,{i:3});for(let t=0;t<3;t++)e.eclair([i+G(-2,2),a+14,o+G(-2,2)],[i+G(-.4,.4),a,o+G(-.4,.4)],[3.4,3.1,1.3],.07,.28);e.flash(i,a+1.5,o,11,`#fff2a0`,4.5,.3),e.anneau(i,a+.2,o,t.r*1.2,`#f4f04a`,.3,2.4),e.gerbe(i,a+.2,o,34,[1,.9,.4],12);let s=uy(i,o,a+.3)[0];e.marque(i,s,o,0,1,0,1.5,0,0,r)},son:(e,t)=>b2(e,t)},cage:{frappe:(e,t,n,r,i)=>r>t.r&&i(n,1),danger:i2,alerte:(e,t)=>t&&[`Cours dans le cercle clair !`,.9],cree(e,t,n,r,i){t.d=i(e.gd.disque,e.sol(`#ffd23a`,`k=smoothstep(.1222,.125,r)*(1.-smoothstep(.42,.55,r))*(.05+.30*u*step(.55,fract((w.x-w.z)*.45+t*1.4)))+(1.-smoothstep(.0,.004,abs(r-.1222)))*.9;`),27,1,27)},eclate(e,t){let{x:n,y:r,z:i}=t;for(let t=0;t<9;t++){let t=G(6.28),a=G(4.6,12);e.eclair([n+Math.cos(t)*a,r+14,i+Math.sin(t)*a],[n+Math.cos(t)*a,r+.1,i+Math.sin(t)*a],[3,2.7,1],.05,.25)}e.flash(n,r+5,i,20,`#fff2a0`,2.6,.3)},son:(e,t)=>b2(e,t,1)}}},S2=9,C2={n:`Ressort`,titre:`Le Bondissant`,hp:102,vit:1.07,taille:.98,c:{base:`#f0ece4`,accent:`#d8437f`,sombre:`#1c1519`,metal:`#b4b0b2`,lumiere:`#ff8fc0`},e:`#ff7fb6`,tir:{n:`Billes`,d:`Des billes qui rebondissent et cognent plus fort à chaque rebond.`,cad:.34,projectile:`bille`,matiere:[`brun`,900],son(e,t,n){e.corps(t*.5,n,260,620,.1,`triangle`,.25),e.joue(`mou`,t*.5,n,1.6)}},a1:{n:`Bond écrasant`,cd:7,i:`bond`,d:`Un saut immense, et tu écrases tout en retombant.`},a2:{n:`Tremplin`,cd:9,i:`tremplin`,d:`Un piège à ressort : les adversaires décollent, toi tu sautes très haut.`},ter:{jp:`大反発`,ro:`Daihanpatsu`,n:`Le Grand Rebond`,d:`Le sol ondule et des anneaux partent du centre.`,contre:`Saute quand l'anneau arrive.`,ciel:`float y=d.y;
      vec3 c=mix(vec3(.98,.62,.52),vec3(.42,.10,.34),smoothstep(-.1,.75,y));
      for(int i=0;i<6;i++){
        float f=float(i),a=f*1.047+.3;
        vec2 q=vec2(atan(sin(atan(d.x,d.z)-a),cos(atan(d.x,d.z)-a)),y);
        float r=length(q);
        float b=.18+f*.035+.025*sin(t*2.+f*1.7);
        c=mix(c,f<3.?vec3(1.,.90,.80):vec3(.92,.20,.45),(tr_(r-b,.011)+tr_(r-b*1.35,.008)+tr_(r-b*1.7,.005)));
      }
      return c;`,dom:`float r=length(P.xz),w=sin(r*1.5-t*4.);
      float b=smoothstep(-.12,.12,w);
      if(abs(N.y)<=.6)b=smoothstep(-.12,.12,sin((P.y+P.x*.2+P.z*.2)*2.2-t*1.5));
      vec3 c=mix(vec3(.78,.13,.36),vec3(.95,.84,.74),b)*(.5+.6*occ);
      c+=pow(max(dot(reflect(-V,N),normalize(vec3(.2,1.,.1))),0.),24.)*.35;
      return c;`,zone:`vague`,lampe:190,pas(e,t,n,r){t.n=1.15,r({y0:`vague`,x:t.x,y:t.y,z:t.z,r:t.r,tel:.4,life:1.95,d:13})},prise:[`ressort-11`,0,1],voix({c:e,s:t,F:n,osc:r,ch:i,plus:a}){return r(`sine`,7.5,55,t.detune),i(n(`peaking`,1200,4)),a(.07,.3,.3),{rate:1.1}},decor({g:e,r:t,M:n,mk:r,cer:i,G:a,fusion:o}){let s=[];for(let e=0;e<=150;e++){let t=e*.42;s.push(new V(Math.cos(t)*1.3,e*.06,Math.sin(t)*1.3))}e.r=r(o([new dd(new yu(s),420,.17,7),a.c(1.7,.4,28).translate(0,9.1,0),a.c(1.7,.3,28).translate(0,.1,0)]),n(`#e8dfe3`,.9,.2),22,(e,n)=>{i(e,n,22,19,50),e.scale.setScalar(.6+t()*1.1)}),e.rr=[];let c=new dr;for(let n=0;n<22;n++)e.r.getMatrixAt(n,c),e.rr.push([c.elements[12],c.elements[14],c.elements[0],t()*6]);r(new cd(1,28,20),n(`#e8508c`,.05,.2,`#3a0a1c`),40,(e,n)=>{i(e,n,40,18,58,t()*15),e.scale.setScalar(.5+t()*1.6)}),e.chaque=t=>{let n=new dr;e.rr.forEach(([r,i,a,o],s)=>{n.makeScale(a,a*(.72+.38*Math.sin(t*2.6+o)),a).setPosition(r,0,i),e.r.setMatrixAt(s,n)}),e.r.instanceMatrix.needsUpdate=!0}}},corps:{ep:.282,ha:.12125,deploie:[2.8,.5,.5,2.8,.5,.5]},icones:{bond:`<path d="M3 14c2-9 13-13 16-1M19 13l2.5-4M19 13l-4.5-2.5M3 21h18M8 18h8"/>`,tremplin:`<path d="M4 21h16M7 21l10-3.5L7 14l10-3.5M4 9h16M12 7V2M9.5 4 12 2l2.5 2"/>`,tir:`<circle cx="17" cy="7" r="4"/><path d="M3 9c1 6 3 11 5 11 1.5 0 2-4 4-7"/>`},mort:{bille:`à la bille`,bond:`d'un Bond écrasant`,tremplin:`au Tremplin`},bot:{vtir:40,a1:(e,t)=>e>4&&e<11&&t.ground,a2:e=>e<9},pas(e,t,n){t.bond>0&&!t.mort&&(t.bond-=n,t.bond<2&&t.ground&&(t.bond=0,e.fxp({t:`ecrase`,id:t.id,x:t.x,y:t.y,z:t.z}),e.auth&&e.autour(t.x,t.y+.6,t.z,4.4,(n,r)=>{if(e.ennemi(t,n)&&my(t,n,1)){let i=Math.max(.5,W(n.x-t.x,n.z-t.z));e.blesse(n,29*(1-r/4.8*.5),t.id,`bond`,{fort:1})&&e.impulsion(n,(n.x-t.x)/i*8,8,(n.z-t.z)/i*8)}})))},actions:{bond:{faire(e,t,n){let[r,,i]=by(n.w,0),a=Math.cos(_y(n.q,-1,1));t.own&&(t.vx=r*15*a,t.vz=i*15*a,t.vy=11.5,t.ground=!1,t.libre=.75),t.bond=2.2},image(e,{X:t,vue:n,P:r,e:i,m:a}){t.anneau(r.x,r.y+.2,r.z,1.8,i,.3,2),t.fumee(r.x,r.y+.1,r.z,6,[.6,.58,.52],.7,3),a&&(n.pli=.5)},son(e,t,n){e.corps(.8,n,90,420,.3,`triangle`,.3),e.souffle(.7,n,300,2400,.4,.8),e.joue(`pot`,.4,n,1.5)}},tremplin:{pose:Ty.avant,faire(e,t,n){let r=e.vise(t,n,13);return e.zones=e.zones.filter(e=>e.y0!==`tremplin`||e.id!==t.id||e.t>1e9),e.zone(t,{y0:`tremplin`,x:r.x,y:Cy(r),z:r.z,r:1.15,life:14,d:17}),{q:r}},son(e,t,n){e.joue(`porte`,.6,n,1.4),e.corps(.4,t,500,200,.2,`triangle`,.5)}}},recus:{tremp(e,t){e.zones=e.zones.filter(e=>e.y0!==`tremplin`||W(e.x-t.x,e.z-t.z)>.2),e.fxp({t:`tremp`,id:t.id,x:t.x,y:t.y,z:t.z})}},evenements:{rebond(e,{X:t,A:n}){n.joue(`mou`,.22,e,G(1.3,2)),t.lueur(e.x,e.y,e.z,.3,`#ff7fb6`,.1,2)},tremp(e,{X:t,A:n}){n.corps(.7,e,160,640,.3,`triangle`,.3),n.joue(`porte`,.7,e,1.6),t.anneau(e.x,e.y+.3,e.z,2.2,`#ff7fb6`,.3,2.4),t.gerbe(e.x,e.y+.4,e.z,16,[1,.5,.7],9,{ny:1})},ecrase(e,{X:t,A:n,vue:r,m:i}){n.corps(1.1,e,120,24,.6),n.joue(`planche`,.9,e,.6),n.joue(`porte`,.8,e,.7),n.grain(.8,e,`brun`,.5,260,{g:12}),t.anneau(e.x,e.y+.2,e.z,4.4,`#ff7fb6`,.4,2.4),t.fumee(e.x,e.y+.2,e.z,12,[.6,.58,.52],1.1,5),t.gerbe(e.x,e.y+.2,e.z,24,[1,.5,.7],10,{ny:.4}),r.secoue(i?.6:.2),i&&(r.pli=.7)}},tirs:{bille:{v:47,g:7,d:15.4,r:.38,vie:1.6,reb:3,couleur:`#ff7fb6`,trainee:[[2,.5,1],.12],trait:[2,.6,1.1],forme:()=>[new rd(.19,3),new xd({color:`#ff5f9e`,metalness:.05,roughness:.22,emissive:`#7a1240`,emissiveIntensity:.7}),60]}},zones:{tremplin:{pas(e,t,n,r){if(t.t>.4){for(let r of e.vivants())if(W(r.x-t.x,r.z-t.z)<t.r+.2&&r.y-t.y<.5&&r.y>t.y-.5){if(e.ennemi(n,r)){e.blesse(r,t.d,t.id,`tremplin`,{fort:1})&&e.impulsion(r,0,15,0,1),e.dit({k:`tremp`,id:t.id,x:t.x,y:t.y,z:t.z});break}(t[`s`+r.id]||0)<e.t&&(t[`s`+r.id]=e.t+.8,e.impulsion(r,r.vx,15,r.vz,1))}}},cree(e,t,n,r,i){let{G:a,fusion:o}=e.o,s=(e,t=.35)=>new xd({color:e,metalness:.7,roughness:t}),c=[];for(let e=0;e<70;e++){let t=e*.5;c.push(new V(Math.cos(t)*.34,e*.0052+.05,Math.sin(t)*.34))}i(a.c(.62,.06,28),s(`#2a2024`),1,1,1,.03),i(new dd(new yu(c),160,.032,6),s(`#d6d2d4`,.2),1,1,1,0),t.h=i(o([a.c(.7,.08,32),a.c(.5,.03,32).translate(0,.05,0)]),s(`#d8437f`,.4),1,1,1,.46),t.d=i(e.gd.disque,e.sol(r,e.F.cercle),1.15,1,1.15)},anime(e,t,n,{t:r}){let i=t.d.material.uniforms;i.u.value=0,i.a.value=.35+.2*Math.sin(r*4)}},vague:{pas(e,t,n,r,i){let a=Math.max(0,t.t-t.tel)*S2;if(a>0)for(let r of e.vivants())e.ennemi(n,r)&&!t[`v`+r.id]&&Math.abs(W(r.x-t.x,r.z-t.z)-a)<.5&&a<t.r&&(t[`v`+r.id]=1,r.y-uy(r.x,r.z,r.y)[0]<.6&&i(r,1)&&e.impulsion(r,0,9,0))},danger(e,t,{L:n,l:r,i}){if(e.t<=e.tel)return;let a=r-(e.t-e.tel)*S2;a>0&&a<2.6&&n.esq>G()*.9&&(i.saut=!0)},alerte:(e,t)=>t&&[`Saute par-dessus !`,.9],cree(e,t,n,r,i){t.d=i(e.gd.disque,e.sol(`#ff5f9e`,`k=step(r,1.)*(exp(-abs(r-u)*34.)*1.1+exp(-abs(r-u+.05)*60.)*.4)*step(.001,u);`),n.r,1,n.r)},anime(e,t,n,{ap:r}){if(t.d.material.uniforms.u.value=Math.max(0,r)*S2/n.r,r>0&&r*S2<n.r)for(let t=0;t<6*e.q.dens;t++){let t=G(6.28),i=r*9;e.add.met(n.x+Math.cos(t)*i,n.y+.15,n.z+Math.sin(t)*i,Math.cos(t)*5,G(2,6),Math.sin(t)*5,{k:1,r:.03,vie:.22,c:[2.4,.7,1.4],g:14})}},son(e,t){e.corps(.7,t,70,210,.5,`triangle`,.2),e.grain(.5,t,`brun`,.5,300)}}}},w2=[[`y = 3 sin x`,e=>[e,3*Math.sin(e*.62)]],[`y = x² ÷ 8 − 5`,e=>[e,e*e/8-5]],[`y = x³ ÷ 60 − x`,e=>[e,e*e*e/60-e]],[`r = θ`,e=>{let t=(e/13.5+1)*6.6;return[Math.cos(t)*t,Math.sin(t)*t]}],[`y = |x| − 4`,e=>[e,Math.abs(e)-4]]];function T2(e){if(e.pts)return e.pts;let t=Math.cos(e.a),n=Math.sin(e.a),r=w2[e.f%w2.length][1],i=[];for(let a=0;a<=90;a++){let[o,s]=r((a/45-1)*13.4);Math.hypot(o,s)<e.r&&i.push([e.x+o*t-s*n,e.z+o*n+s*t])}return e.pts=i}function E2(e,t,n){let r=1e9,i=[1e9,1,0];for(let a of T2(e)){let e=t-a[0],o=n-a[1],s=e*e+o*o;s<r&&(r=s,i=[0,e,o])}return i[0]=Math.sqrt(r),i}var e4=()=>`signe`+(G(8)|0),t4={n:`Dylan`,titre:`Le Savant`,hp:100,vit:1,taille:.99,c:{base:`#18243f`,accent:`#eef3e6`,sombre:`#10131c`,metal:`#a9b4c2`,lumiere:`#b9f73e`,glace:`#8fe6c8`},e:`#b9f73e`,tir:{n:`Symboles`,d:`Des signes de maths lancés sur une courbe sinus.`,cad:.27,projectile:`symbole`,matiere:[`metal`,5400],sonAvant(e,t,n){e.joue(`verreP`,t*.45,n,1.9),e.joue(`clic`,t*.5,n,1.7),e.corps(t*.3,n,1500,420,.06,`triangle`,.3)}},a1:{n:`Exponentielle`,cd:8,i:`expo`,d:`Une zone sur l'endroit visé : les dégâts doublent à chaque instant. 2, 4, 8, 16.`},a2:{n:`Nombre d'or`,cd:8,i:`spirale`,d:`Une spirale dorée part de toi et emporte tout le monde en tournant.`},ter:{ar:1,jp:`المبرهنة الأخيرة`,ro:`Al-mubarhana al-akhīra`,n:`Le Dernier Théorème`,d:`Le sol devient un repère. Des courbes se tracent, puis explosent.`,contre:`Écarte-toi de la courbe avant la fin du tracé.`,ciel:`float az=atan(d.x,d.z),y=d.y;
      vec3 c=mix(vec3(.022,.070,.090),vec3(.004,.010,.028),smoothstep(-.05,.7,y));
      vec2 g=vec2(az*9.549,y*16.);
      c+=(tr_(abs(fract(g.x)-.5)-.5,.010)+tr_(abs(fract(g.y)-.5)-.5,.012))*vec3(.05,.16,.19)*smoothstep(.95,.5,abs(y));
      for(int i=0;i<4;i++){
        float f=float(i),a=.055+.02*f,w=.10+f*.085+a*sin(az*(3.+f*2.)+t*(.5+f*.25))*(f==2.?sin(az*2.):1.);
        float e=abs(y-w);
        vec3 q=f==0.?vec3(.55,1.5,.12):f==1.?vec3(.95,1.,.92):f==2.?vec3(.15,.75,1.4):vec3(1.5,.62,.12);
        c+=q*(exp(-e*260.)*1.3+exp(-e*34.)*.13);
      }
      if(y>.12){
        vec2 p=d.xz/y;
        float r=length(p),a=atan(p.y,p.x);
        c+=tr_(r-2.1*abs(cos(2.5*a+t*.08)),.014)*vec3(.75,1.5,.18);
        c+=tr_(r-1.15-.35*sin(8.*a-t*.4),.010)*vec3(.9,.95,.9)*.8;
        float sp=fract((log(r+.001)/.306-a+t*.15)/6.28318);
        c+=(1.-smoothstep(.0,.012+fwidth(sp),min(sp,1.-sp)))*vec3(1.4,.85,.22)*.9*smoothstep(4.5,2.6,r)*smoothstep(2.2,2.5,r);
        for(int i=1;i<5;i++)c+=tr_(r-float(i)*.8,.004)*vec3(.12,.3,.32);
      }
      return c;`,dom:`float bl=clamp(1.5-fwidth(p.x+p.y)*2.5,0.,1.);
      vec2 g=abs(fract(p)-.5),G=abs(fract(p*.2)-.5);
      vec3 c=vec3(.012,.034,.046)*(.6+.6*occ)*(.8+.4*fbm(p*1.6));
      c+=(1.-smoothstep(.0,.02+fwidth(p.x),.5-max(g.x,g.y)))*vec3(.035,.12,.14)*bl;
      c+=(1.-smoothstep(.0,.006+fwidth(p.x)*.2,.5-max(G.x,G.y)))*vec3(.09,.32,.36);
      if(abs(N.y)>.6){
        float F=sin(P.x*.55+t*.35)+cos(P.z*.55-t*.28),l=F*2.5;
        c+=tr_(abs(fract(l)-.5)-.5,.03)*mix(vec3(.10,.42,.9),vec3(.45,1.1,.12),smoothstep(-1.6,1.6,F))*.55*exp(-d*.012);
        c+=(tr_(P.x,.045)+tr_(P.z,.045))*vec3(.95,1.,.9);
        c+=(tr_(P.x,.22)*tr_(abs(fract(P.z)-.5)-.5,.03)+tr_(P.z,.22)*tr_(abs(fract(P.x)-.5)-.5,.03))*vec3(.9,1.,.85);
        float an=fract(d*.1-t*.35);
        c+=exp(-abs(an-.5)*50.)*vec3(.35,.9,.08)*.35;
      }
      return c+ciel(9,normalize(vec3(reflect(-V,N).x,abs(reflect(-V,N).y)+.02,reflect(-V,N).z)),t)*.10;`,zone:`courbe`,lampe:130,sol:`#3d5560`,debris:[`signe`,`#d6ff7a`],pas(e,t,n,r){let i=e.rnd;t.n=1.5,r({y0:`courbe`,f:e.cf=((e.cf??i()*5|0)+1+(i()*3|0))%w2.length,a:Math.round(i()*628)/100,x:t.x,y:t.y,z:t.z,r:t.r,tel:1,life:1.45,d:28})},prise:[`dylan-sied-21`,null,null,.35],voix({F:e,ch:t,plus:n}){t(e(`highpass`,140),e(`peaking`,2800,5)),n(.012,.4,.3),n(.21,.3,.42)},decor({g:e,r:t,mk:n,cer:r,mr:i,col:a,liste:o,anime:s,D:c}){let l=[];for(let e=0;e<8;e++){let s=n(c[`signe`+e],i,9,(n,i)=>{r(n,i*8+e,72,17,48,2+t()*19),n.lookAt(0,n.position.y*.8,0),n.scale.setScalar(.9+t()*t()*5)});for(let t=0;t<9;t++)a(s,t,[`#d6ff7a`,`#ffffff`,`#7fd8ff`,`#ffb066`][(t+e)%4]);l.push([s,o(s,9)])}n(c.fiole,i,9,(e,n)=>{r(e,n,9,19,34),e.scale.setScalar(1.6+t()*2)});let u=n(c.atome,i,8,(e,n)=>{r(e,n,8,22,44,5+t()*13),e.scale.setScalar(.8+t()*1.3)}),d=o(u,8),f=n(c.helice,i,6,(e,n)=>{r(e,n,6,26,46,-.5),e.scale.setScalar(1.5+t()*1.4)}),p=o(f,6);n(c.equerre,i,5,(e,n)=>{r(e,n,5,28,50,t()*5),e.lookAt(0,e.position.y,0),e.rotateZ(t()*.8-.2),e.scale.setScalar(1.6+t())}),n(c.compas,i,5,(e,n)=>{r(e,n,5,24,46),e.rotation.y=t()*6,e.scale.setScalar(1.6+t()*1.4)}),e.anim=e=>{for(let[t,n]of l)s(t,n,(t,n)=>{t.position.y+=Math.sin(e*n.v+n.h)*.9,t.rotateY(Math.sin(e*.6*n.v+n.h)*.35)});s(u,d,(t,n)=>{t.rotation.set(e*.5*n.v,e*.8*n.v+n.h,0)}),s(f,p,(t,n)=>{t.rotation.y=e*.5+n.h})}}},corps:{ep:.288,ha:.1225,deploie:[2.3,.12,.25,.8,1.7,-.2],trace:1},icones:{expo:`<path d="M3 3v18h18M5.5 18.5c8 0 12-4 13-14.5"/><path d="M15.5 6 18.5 4l2 3"/>`,spirale:`<path d="M12 12c0-1.5 2-1.5 2 .5 0 2.5-4.5 2.5-4.5-1C9.5 7 17 7 17 12.5 17 19 6 19 6 11 6 4 15 2.5 19.5 6"/>`,tir:`<path d="M3 7h18M8 7v13M16 7v10c0 2 1 3 3.5 3"/>`},mort:{symbole:`avec les maths`,expo:`par l'Exponentielle`,spirale:`avec le Nombre d'or`},bot:{vtir:50},objets:({E:e})=>({craie:e(`#d6ff7a`,1.5),barre:new iu(1,1,1).translate(0,.5,0),mBar:new xd({color:`#7fae2a`,metalness:.2,roughness:.3,emissive:`#a6ee2c`,emissiveIntensity:.75}),mCourbe:new yd({transparent:!0,depthWrite:!1,side:2,blending:2,polygonOffset:!0,polygonOffsetFactor:-4,uniforms:{u:{value:0},a:{value:1},t:{value:0}},vertexShader:`varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;uniform float u,a,t;void main(){float w=abs(q.y),k=step(q.x,u)*((1.-smoothstep(.10,.16,w))*1.+(1.-smoothstep(.95,1.,w))*(.10+.12*step(.5,fract(q.x*40.-t*2.)))+smoothstep(.90,.94,w)*(1.-smoothstep(.97,1.,w))*.5)+exp(-abs(q.x-u)*60.)*(1.-w)*1.2+(1.-smoothstep(.02,.06,w))*.25*step(.5,fract(q.x*30.));vec3 c=mix(vec3(1.3,2.6,.35),vec3(2.4,2.5,2.2),1.-smoothstep(.05,.2,w));gl_FragColor=vec4(c,clamp(k*a,0.,1.));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})}),debris({nu:e,lisse:t}){let n={};for(let r=0;r<8;r++)n[`signe`+r]=[e(`signe`+r),t(1.5)];return n},actions:{expo:{pose:Ty.avant,faire(e,t,n){let r=e.vise(t,n,22);return e.zone(t,{y0:`expo`,x:r.x,y:Cy(r),z:r.z,r:3.8,tel:.35,life:1.95,d:2.3,tick:.38}),{q:r}},sonAvant(e,t){for(let n=0;n<4;n++)e.joue(`verreP`,.3+n*.15,t,.9+Math.random()*.7,{dans:.35+n*.38}),e.joue(`metalP`,.3+n*.18,t,G(.7,1.2),{dans:.35+n*.38});e.souffle(.5,t,200,5200,1.6,2,`bandpass`,1.2)}},spirale:{pose:Ty.large,faire:(e,t)=>e2(e,t,`spirale`,{r:6.2,d:24,pousse:11.2,haut:7,tourne:13}),image(e,{X:t,P:n,vue:r}){let i=uy(n.x,n.z,n.y+.3)[0];t.spirale(n.x,i,n.z,8,`#ffc24a`,.95,{i:3}),t.spirale(n.x,i+.9,n.z,6,`#b9f73e`,.7,{i:2}),t.onde(n.x,i,n.z,7,`#ffc24a`,.55),t.flash(n.x,n.y+1.2,n.z,8,`#ffc24a`,3,.35);for(let e=0;e<70*r.q.dens;e++){let a=e/(70*r.q.dens),o=a*15,s=.5*Math.exp(.17*o);t.add.met(n.x+Math.cos(o)*s*.55,i+.3+a*1.2,n.z+Math.sin(o)*s*.55,-Math.sin(o)*13+Math.cos(o)*6,1.5,Math.cos(o)*13+Math.sin(o)*6,{k:1,r:.05,vie:.35+a*.35,c:e%3?[2.8,1.8,.4]:[1.2,2.4,.4],f:1.5})}t.lance(()=>`signe`+(Math.random()*8|0),n.x,n.y+1,n.z,8,9,{haut:4,etale:1.6,p:{s:.13,vie:.8,c:`#ffd98a`}})},sonAvant(e,t,n){e.souffle(.9,n,380,2900,.55,2.2),e.corps(.9,n,150,36,.5),e.joue(`lame`,.5,n,.6),e.joue(`verreL`,.4,n,1.2)}}},tirs:{symbole:{v:55,d:10.3,r:.42,vie:.95,couleur:`#b9f73e`,trainee:[[.9,2,.2],.09],trait:[.9,2.2,.3],variantes:8,forme:({nu:e},t,n)=>[e(`signe`+n).scale(.44,.44,.44),t.craie,20],decale(e){let t=this.vie-e.vie,n=t*34+e.n*3,r=Math.hypot(e.vx,e.vz)||1,i=Math.sin(n)*.26*Math.min(1,t*12);return[-(e.vz/r)*i,e.vx/r*i]},impact(e,t){e.lance(e4,t.x,t.y,t.z,2,3,{p:{s:.13,vie:.5,c:`#d6ff7a`}})}}},zones:{expo:{pas(e,t,n,r){if(!(t.t<t.tel)&&(t.k=(t.k||0)-r,t.k<=0)){t.k=t.tick;let r=t.d*2**(t.i=(t.i??-1)+1);for(let i of e.vivants())e.ennemi(n,i)&&W(i.x-t.x,i.z-t.z)<t.r+.3&&Math.abs(i.y-t.y)<3.6&&e.blesse(i,r,t.id,`expo`,{fort:r>10})}},danger:r2,cree(e,t,n,r,i){s2(e,t,n,r,i);let a=t.b=new Tc(e.gd.barre,e.gd.mBar,40);a.frustumCulled=!1,t.add(a)},anime(e,t,n,{t:r,u:i,ap:a,fin:o}){let s=e.tmp,c=Math.max(0,a)/.38,l=Math.min(3.4,.1*2.4**Math.max(0,c));for(let e=0;e<40;e++){let a=e*2.39996,c=Math.sqrt((e+.5)/40)*n.r*.95,u=(.35+.65*(1-c/n.r))*l*(.85+.15*Math.sin(r*9+e))*Math.min(1,o*5)+.02;s.position.set(Math.cos(a)*c,0,Math.sin(a)*c),s.rotation.set(0,a,0),s.scale.set(.26,u*i,.26),s.updateMatrix(),t.b.setMatrixAt(e,s.matrix)}s.scale.setScalar(1),s.rotation.set(0,0,0),t.b.instanceMatrix.needsUpdate=!0,a>0&&(e.flash(n.x,n.y+1,n.z,5,`#b9f73e`,.4*Math.min(4,1.7**c),.06),Math.random()<.3*e.q.dens*(1+c)&&e.lance(`signe`+(G(8)|0),n.x,n.y+.3,n.z,1,1,{etale:n.r,haut:5,p:{s:.22,vie:.8,g:2,c:`#d6ff7a`}}))},eclate(e,t){e.onde(t.x,t.y,t.z,t.r*1.2,`#b9f73e`,.5)}},courbe:{frappe:(e,t,n,r,i)=>E2(t,n.x,n.z)[0]<1.4&&i(n,1),danger(e,t,{S:n,L:r}){if(e.t>.25&&e.t<e.tel&&n.dansTer(t)){let n=E2(e,t.x,t.z);if(n[0]<1.9&&G()<r.tech*.7+.1)return[n[1]||.1,n[2]||.1]}},alerte:(e,t)=>t&&[w2[e.f]?.[0]+`. Écarte-toi !`,.9],cree(e,t,n){let r=T2(n),i=[],a=[],o=[];r.forEach(([e,t],s)=>{let c=r[Math.max(0,s-1)],l=r[Math.min(r.length-1,s+1)],u=l[0]-c[0],d=l[1]-c[1],f=Math.hypot(u,d)||1,p=uy(e,t,n.y+1.4)[0]-n.y+.09;for(let o of[-1,1])i.push(e-d/f*1.25*o-n.x,p,t+u/f*1.25*o-n.z),a.push(s/(r.length-1),o);if(s){let e=s*2;o.push(e-2,e-1,e,e,e-1,e+1)}});let s=new bo;s.setAttribute(`position`,new ao(i,3)),s.setAttribute(`uv`,new ao(a,2)),s.setIndex(o),t.d=new ec(s,e.gd.mCourbe.clone()),t.d.frustumCulled=!1,t.jete=s,t.add(t.d)},anime(e,t,n,{tel:r,u:i}){if(n.t>=r)return;let a=T2(n),o=a[Math.min(a.length-1,i*a.length|0)];o&&(e.lueur(o[0],n.y+.3,o[1],.7,`#d6ff7a`,.1,3),e.gerbe(o[0],n.y+.2,o[1],2,[.7,1,.2],5,{ny:.7}))},eclate(e,t){let n=t.y,r=T2(t);r.forEach((t,r)=>{if(r%3)return;let i=uy(t[0],t[1],n+1.4)[0];e.add.met(t[0],i+.1,t[1],0,G(9,17),0,{k:1,r:.1,vie:.4,c:[1.3,2.6,.4],g:12}),r%6==0&&e.lance(`signe`+(G(8)|0),t[0],i+.3,t[1],1,2,{haut:9,p:{s:G(.3,.5),vie:.9,c:r%12?`#ffffff`:`#c8ff4e`}})});let i=r[r.length>>1];i&&e.flash(i[0],n+2,i[1],18,`#b9f73e`,3,.35)},son(e){e.corps(1,null,150,26,.55),e.joue(`verreL`,.7,null,.8),e.grain(.8,null,`cran`,.4,2600,{g:12})}}}},n4=23,r4=e=>{let t=(e.t-e.tel)*n4-15;return[e.x+Math.cos(e.a)*t,e.z+Math.sin(e.a)*t]},i4={n:`Vatsan`,titre:`Le Gamer`,hp:104,vit:1.04,taille:1,c:{base:`#1d3fd6`,accent:`#ff6a1a`,sombre:`#12131d`,metal:`#aeb6c6`,lumiere:`#38e1ff`,bleu:`#38e1ff`,rouge:`#ff3d6e`},e:`#ff7a2a`,tir:{n:`Pixels`,d:`Des cubes de lumière en rafale très rapide.`,cad:.17,projectile:`pixel`,matiere:[`cran`,3300],sonAvant(e,t,n){e.corps(t*.34,n,1300,260,.05,`square`,.4),e.joue(`zap`,t*.14,n,G(1.8,2.6))}},a1:{n:`Voiture-fusée`,cd:8,i:`voiture`,d:`Une voiture à réacteur part devant toi, percute et explose.`},a2:{n:`Construction`,cd:9,i:`construit`,d:`Un mur de blocs sort du sol et tu décolles au-dessus, tir prêt.`},ter:{jp:`究極アリーナ`,ro:`Kyūkyoku arīna`,n:`L'Arène Ultime`,d:`Un stade géant : ballons et voitures-fusées foncent sur les adversaires.`,contre:`Sors de la piste lumineuse avant le passage.`,glsl:`
float hexa(vec2 p){
  p*=vec2(1.1547,1.);
  p.y+=mod(floor(p.x),2.)*.5;
  p=abs(fract(p)-.5);
  return abs(max(p.x*1.5+p.y,p.y*2.)-1.);
}`,ciel:`float az=atan(d.x,d.z),y=d.y;
      vec2 p=d.xz/(abs(y)+.16);
      float r=length(p),a=atan(p.y,p.x),f=fbm(vec2(r*1.1-t*.12,a*1.3+r*1.6-t*.22)*1.3);
      vec3 c=mix(vec3(.05,.022,.15),vec3(.30,.06,.44),f*f*1.7);
      c=mix(c,vec3(.03,.10,.42),smoothstep(.5,.8,fbm(p*.7+4.))*.6);
      c=mix(c,vec3(1.1,.34,.10),exp(-abs(y-.02)*9.)*.55);
      vec2 h=vec2(az*7.,y*12.);
      float x=hexa(h);
      c+=(1.-smoothstep(.02,.07,x))*vec3(.12,.75,1.1)*(.20+.8*pow(.5+.5*sin(y*18.-t*2.5),8.))*smoothstep(.0,.25,y)*smoothstep(.95,.5,y);
      vec2 q=vec2(az*20.,y*44.),id=floor(q);
      if(y<.26&&y>.02){
        float on=h21(id+floor(t*1.5+h21(id)*9.));
        vec2 z=abs(fract(q)-.5);
        c=mix(c,vec3(.02,.018,.05),.85);
        c+=step(max(z.x,z.y),.30)*step(.55,on)*(h21(id*1.7)>.5?vec3(.1,.7,1.2):vec3(1.3,.42,.08))*.8;
      }
      for(int i=0;i<8;i++){
        float s=float(i)*.7854+.39,w=abs(atan(sin(az-s),cos(az-s)));
        c+=vec3(1.,.97,.9)*(exp(-(w*w+(y-.33)*(y-.33))*900.)*5.+exp(-w*(26.-12.*y))*exp(-abs(y-.33)*3.5)*.22);
      }
      return c;`,dom:`float s=smoothstep(-.05,.05,P.z);
      vec3 eq=mix(vec3(.06,.42,1.3),vec3(1.3,.36,.05),s);
      vec3 c=mix(vec3(.018,.030,.085),vec3(.075,.026,.045),s)*(.5+.7*occ);
      float x=hexa(p*.62),bl=clamp(1.5-fwidth(p.x+p.y)*2.,0.,1.);
      float pu=pow(.5+.5*sin(d*.45-t*3.2),10.);
      c+=(1.-smoothstep(.03,.10,x))*eq*(.13+.75*pu)*bl;
      vec2 id=floor(p*1.6);
      c+=step(.975,h21(id+floor(t*2.)))*eq*.35*bl;
      if(abs(N.y)>.6){
        c+=(tr_(P.z,.07)+tr_(d-5.,.07)+tr_(d-.35,.3)*.7)*vec3(1.3,1.35,1.5);
        float bx=max(abs(P.x)-9.,abs(abs(P.z)-13.)-4.);
        c+=tr_(bx,.06)*eq*1.1;
      }
      return c+ciel(10,normalize(vec3(reflect(-V,N).x,abs(reflect(-V,N).y)+.05,reflect(-V,N).z)),t)*(.12+.3*pow(1.-max(dot(N,V),0.),4.));`,zone:`ballon`,lampe:140,sol:`#4a4f96`,debris:[`cube`,`#38e1ff`],pas(e,t,n,r){let i=e.rnd;t.n=1.45;for(let e of n.slice(0,3))r({y0:`ballon`,v:+(i()<.5),a:Math.round(i()*628)/100,x:e.x+e.vx*.3,y:uy(e.x,e.z,e.y+.4)[0],z:e.z+e.vz*.3,r:2,tel:.8,life:2.1,d:22})},prise:[`vatsan-lame-21`,null,null,.35],voix({c:e,F:t,osc:n,ch:r,plus:i}){let a=e.createGain();return a.gain.value=.74,n(`square`,88,.2,a.gain),r(a,t(`highshelf`,3e3,5)),i(.085,.35,.3),{rate:1.03}},decor({g:e,r:t,mk:n,cer:r,mr:i,col:a,liste:o,anime:s,D:c}){n(c.but,i,2,(e,t)=>{e.position.set(0,0,t?30:-30),e.rotation.y=t?Math.PI:0,e.rotation.y+=Math.PI,e.scale.setScalar(1.7)});let l=n(c.voiture,i,12,(e,t)=>r(e,t,12,20,30)),u=o(l,12),d=n(c.ballon,i,7,(e,n)=>{r(e,n,7,21,44,6+t()*12),e.scale.setScalar(1.6+t()*2.4)}),f=o(d,7),p=n(c.manette,i,9,(e,n)=>{r(e,n,9,22,44,6+t()*14),e.lookAt(0,e.position.y*.7,0),e.rotateY(Math.PI),e.scale.setScalar(1+t()*1.6)}),m=o(p,9);n(c.coffre,i,8,(e,n)=>{r(e,n,8,17.5,26),e.lookAt(0,e.position.y,0),e.rotateY(Math.PI),e.scale.setScalar(1.1+t()*.7)});let h=[];for(let e=0;e<16;e++){let n=e/16*6.283+.2,r=25+t()*18,i=2+(t()*6|0);for(let e=0;e<i;e++)h.push([Math.cos(n)*r,e*1.92+.96,Math.sin(n)*r,n]);t()<.6&&h.push([Math.cos(n)*r-Math.sin(n)*1.92,.96,Math.sin(n)*r+Math.cos(n)*1.92,n])}let g=n(c.bloc,i,h.length,(e,t)=>{e.position.set(...h[t]),e.rotation.y=-h[t][3],e.scale.setScalar(2)});h.forEach((e,t)=>a(g,t,[`#8fc4ff`,`#ffb27a`,`#d9a8ff`][(e[3]*5+t)%3|0])),n(c.coupe,i,4,(e,t)=>{let n=t*1.571+.785;e.position.set(Math.cos(n)*34,1.5,Math.sin(n)*34),e.scale.setScalar(2.6)}),e.anim=e=>{s(l,u,(t,n,r)=>{let i=19+r%4*3.4,a=n.h+e*(r%2?1:-1)*(9/i)*(.8+n.v*.5);t.position.set(Math.cos(a)*i,r%3?0:4+Math.sin(e+n.h)*2.5,Math.sin(a)*i),t.rotation.set(0,r%2?-a+Math.PI:-a,r%3?0:Math.sin(e*1.4+n.h)*.6),t.scale.setScalar(1.7)}),s(d,f,(t,n)=>{t.position.y=Math.max(n.s,n.p.y*Math.abs(Math.sin(e*.8*n.v+n.h))+n.s),t.rotation.set(e*n.v,e*.6,0)}),s(p,m,(t,n)=>{t.position.y+=Math.sin(e*n.v+n.h)*1.1,t.rotateZ(Math.sin(e*.9*n.v+n.h)*.3)})}}},corps:{ep:.312,ha:.1275,deploie:[.25,.1,1.5,.25,.1,1.5]},icones:{voiture:`<path d="M2.5 15.5v-3l3-1 2.5-4h7l3 4 3.5 1v3h-2M9 15.5h6M2.5 15.5h2M9 7.5V11.5M6 11.5h11"/><circle cx="6.8" cy="16" r="2.2"/><circle cx="17.2" cy="16" r="2.2"/>`,construit:`<path d="M3 21V11h18v10zM3 16h18M9 11v5M15 11v5M12 16v5M6 16v5M18 16v5M12 8V2M9 5l3-3 3 3"/>`,tir:`<path d="M3 13h6v6H3zM10 5h5v5h-5zM17 11h4v4h-4zM13 16h3v3h-3z"/>`},mort:{pixel:`aux pixels`,voiture:`en Voiture-fusée`},bot:{vtir:60,a2:(e,t)=>e>5||t.hp<50},debris:({D:e,lisse:t,matRobot:n})=>({cube:[new iu(1,1,1),t(1.7)],bloc:[e.bloc,n()]}),actions:{voiture:{pose:Ty.avant,faire(e,t,n){e.tire(t,`voiture`,n,{lat:0})},image(e,{X:t,vue:n,m:r,vx:i,vy:a,vz:o}){t.lueur(i,a,o,1.2,`#ff7a2a`,.2,3),t.anneau(i,a,o,2,`#38e1ff`,.3,2.4),r&&(n.recul=1.3)},sonAvant(e,t,n){e.souffle(1,n,240,2600,.9,.8,`bandpass`,.05),e.corps(.7,n,60,190,.8,`sawtooth`,.5),e.joue(`porte`,.5,n,1.3)}},construit:{pose:Ty.large,faire(e,t,n){t.own&&(t.vy=11,t.ground=!1,t.vol=Math.min(100,t.vol+40),t.cf=0),t2(e,t,n,{hx:2,hz:.3,bl:!0,life:5,hp:90})},image(e,{X:t,S:n,vue:r,P:i,m:a}){let o=n.murs.at(-1);o&&(t.onde(o.cx,o.y0,o.cz,3.4,`#38e1ff`,.45),t.lance(`cube`,o.cx,o.y0+.3,o.cz,16,4,{etale:1.8,haut:9,p:()=>({s:.06+Math.random()*.1,vie:.7,c:Math.random()<.5?`#38e1ff`:`#ff7a2a`})})),t.colonne(i.x,i.y,i.z,.8,5,`#38e1ff`,.5),t.onde(i.x,i.y,i.z,2.6,`#ff7a2a`,.4),a&&(r.pli=.5)},sonAvant(e,t,n){for(let t=0;t<6;t++)e.joue(t%2?`planche`:`metalM`,.55,n,G(.9,1.5),{dans:t*.045});e.souffle(.5,n,300,2200,.35,.8)}}},murs:{est:e=>e.bl,max:60,forme:({D:e,matRobot:t})=>[e.bloc,t()],place(e,t,n,r){for(let i=0;i<4;i++)for(let a=0;a<3&&!(t>58);a++){let o=Math.max(0,Math.min(1,(n.t-a*.06-i*.015)*8)),s=Math.min(1,(n.life-n.t)*5),c=o<1?o*(1.6-.6*o):1,l=i-1.5;r.position.set(n.cx+l*n.c,n.y0+.42+a*.835+(1-o)*1.2,n.cz-l*n.s),r.rotation.set(0,Math.atan2(n.s,n.c),0),r.scale.set(1.02*c*s,.86*c*s,.66*c*s),r.updateMatrix(),e.setMatrixAt(t,r.matrix),e.setColorAt(t++,new H(n.hp<40?`#ff8a6a`:(i+a)%2?`#8fc4ff`:`#ffb27a`))}return t}},evenements:{boum(e,{X:t,A:n,vue:r,me:i}){n.corps(1.1,e,130,22,.6),n.joue(`metalL`,.9,e,.6),n.joue(`porte`,.7,e,.8),n.souffle(1,e,3800,90,.7,.5,`lowpass`),t.flash(e.x,e.y+.3,e.z,10,`#ff9a3a`,5,.35),t.dome(e.x,e.y,e.z,3.6,`#ff7a2a`,.45),t.onde(e.x,uy(e.x,e.z,e.y+.3)[0],e.z,5,`#ff7a2a`,.5),t.gerbe(e.x,e.y,e.z,44,[1,.55,.15],15),t.fumee(e.x,e.y,e.z,14,[.16,.15,.17],1.7,4,1.3,.55),t.lance(`tole`,e.x,e.y+.2,e.z,14,9,{p:()=>({s:.1+Math.random()*.16,c:Math.random()<.5?`#4a6bff`:`#ff8a3a`})}),i&&r.secoue(Math.max(0,.7-W(e.x-i.x,e.z-i.z)*.06))}},tirs:{pixel:{v:60,d:5.9,r:.28,vie:.85,couleur:`#38e1ff`,trait:e=>e.n%3?[.3,1.6,2.4]:[2.4,.9,.2],teinte:e=>e.n%3?`#38e1ff`:`#ff7a2a`,forme:({lisse:e})=>[new iu(.17,.17,.26),e(2.4),90],tourne:(e,t,n)=>e.rotateZ(t.n+n*9),impact(e,t){e.lance(`cube`,t.x,t.y,t.z,4,4,{p:e=>({s:G(.04,.09),vie:.45,c:e%2?`#ff7a2a`:`#38e1ff`})})}},voiture:{v:30,d:30,r:.85,vie:1.05,boum:3.6,explose(e,t,n,r){let i=this;e.fxp({t:`boum`,id:t.id,x:n.x,y:n.y,z:n.z}),e.auth&&e.autour(n.x,n.y,n.z,i.boum,(a,o)=>{if(a!==r&&e.ennemi(t,a)){let r=Math.max(.5,W(a.x-n.x,a.z-n.z));e.blesse(a,i.d*(.85-o/i.boum*.45),t.id,`voiture`,{fort:1})&&e.impulsion(a,(a.x-n.x)/r*11,7,(a.z-n.z)/r*11)}})},couleur:`#ff7a2a`,trainee:[[2.6,.9,.2],.42],forme:({D:e,matRobot:t})=>[e.voiture.clone().translate(0,-.5,0),t(),6],sillage(e,t){let n=Math.hypot(t.vx,t.vy,t.vz)||1;e.flash(t.x,t.y,t.z,4,`#ff7a2a`,1.4,.06);for(let r=0;r<3*e.q.dens;r++)e.add.met(t.x-t.vx/n*1.4+G(-.25,.25),t.y+G(-.1,.15),t.z-t.vz/n*1.4+G(-.25,.25),-t.vx*.2,G(-1,1),-t.vz*.2,{k:1,r:.09,vie:.2,c:r%2?[2.8,1,.2]:[.4,1.6,2.6]});Math.random()<.4&&e.fumee(t.x-t.vx/n*1.6,t.y,t.z-t.vz/n*1.6,1,[.5,.5,.55],.7,.5,.7,.28)}}},zones:{ballon:{pas(e,t,n,r,i){if(t.t<=t.tel)return;let[a,o]=r4(t);for(let r of e.vivants())e.ennemi(n,r)&&!t[`v`+r.id]&&W(r.x-a,r.z-o)<t.r+.3&&r.y-t.y<2.9&&r.y>t.y-2&&(t[`v`+r.id]=1,i(r,1)&&e.impulsion(r,Math.cos(t.a)*15,8,Math.sin(t.a)*15))},danger(e,t,{L:n}){let r=-(t.x-e.x)*Math.sin(e.a)+(t.z-e.z)*Math.cos(e.a),[i,a]=r4(e);if(Math.abs(r)<e.r+.9&&(t.x-i)*Math.cos(e.a)+(t.z-a)*Math.sin(e.a)>-1&&G()<n.tech*.5+.05)return[-Math.sin(e.a)*(r<0?-1:1),Math.cos(e.a)*(r<0?-1:1)]},alerte:(e,t)=>t&&[`Sors de la piste !`,.9],cree(e,t,n,r,i){let{D:a,matRobot:o}=e.o;t.d=i(e.gd.plan,e.sol(n.v?`#ff7a2a`:`#38e1ff`,e.F.bande),32,1,n.r*2),t.d.rotation.y=-n.a,t.m=i(n.v?a.voiture:a.ballon,o(),1,1,1,0),t.m.scale.setScalar(n.v?1.75:n.r*.95),t.m.visible=!1,t.rotation.order=`YXZ`},anime(e,t,n,{ap:r}){let[i,a]=r4(n),o=r>0&&n.t<n.life;if(t.m.visible=o,t.m.position.set(i-n.x,n.v?.05:n.r*.95,a-n.z),n.v?t.m.rotation.set(0,-n.a-Math.PI/2,0):(t.m.rotation.order=`YXZ`,t.m.rotation.set(0,-n.a+Math.PI/2,0),t.m.rotateX(r*n4/n.r)),o){let t=n.v?[2.8,1,.2]:[.3,1.6,2.6];e.flash(i,n.y+1.4,a,6,n.v?`#ff7a2a`:`#38e1ff`,1.6,.06);for(let r=0;r<5*e.q.dens;r++)e.add.met(i-Math.cos(n.a)*1.8+G(-.7,.7),n.y+G(.2,2.4),a-Math.sin(n.a)*1.8+G(-.7,.7),Math.cos(n.a)*12,0,Math.sin(n.a)*12,{k:1,r:.07,vie:.28,c:t})}},son(e,t){e.souffle(1,t,180,2400,1.1,.8,`bandpass`,.3),e.corps(.9,t,60,120,.9,`sawtooth`,.4)}}}};function a4(e,t){if(e.fxp({t:`bat`,id:t.id,x:t.x,y:t.y,z:t.z}),!e.auth)return;let n=0;e.autour(t.x,t.y+.8,t.z,5.2,(r,i)=>{if(e.ennemi(t,r)&&my(t,r,1)&&e.blesse(r,13.5*(1-i/5.6*.35),t.id,`battement`)){n++;let i=Math.max(.5,W(r.x-t.x,r.z-t.z));e.impulsion(r,(r.x-t.x)/i*7,3,(r.z-t.z)/i*7)}}),n&&!t.mort&&e.dit({k:`soin`,id:t.id,hp:Math.min(t.max,t.hp+8*n)})}var o4=(e,t,n)=>{e.corps(t,n,92,34,.22),e.joue(`mou`,t*.5,n,.6),setTimeout(()=>{e.corps(t*.8,n,74,28,.26)},170)},s4={n:`Lucas`,titre:`Le Roi de Cœur`,hp:108,vit:1,taille:1.01,c:{base:`#8c1236`,accent:`#e8b63c`,sombre:`#1b1014`,metal:`#d7c9b4`,lumiere:`#ff5f8f`},e:`#ff4f86`,tir:{n:`Cœurs`,d:`Des cœurs qui suivent un peu leur cible.`,cad:.32,projectile:`coeur`,matiere:[`blanc`,1500],sonAvant(e,t,n){e.corps(t*.5,n,210,90,.1,`sine`),e.souffle(t*.4,n,1800,700,.12,1.2),e.joue(`air`,t*.4,n,1.7)}},a1:{n:`Cœur brisé`,cd:8,i:`brise`,d:`Un cœur géant se forme sur l'endroit visé, puis se brise en éclats qui ralentissent.`},a2:{n:`Battement`,cd:10,i:`battement`,d:`Deux battements autour de toi. Chaque adversaire touché te rend de la vie.`},ter:{ar:1,jp:`مملكة الرايتين`,ro:`Mamlakat ar-rāyatayn`,n:`Le Royaume aux Deux Drapeaux`,d:`Sous la couronne géante, un cœur bat : chaque battement frappe tout le royaume.`,contre:`Cours sous le drapeau qui s'illumine, Algérie ou Pakistan.`,glsl:`
float c2(vec2 p){
  return dot(p,p);
}
float sdC(vec2 p){
  p.x=abs(p.x);
  if(p.y+p.x>1.)return sqrt(c2(p-vec2(.25,.75)))-.35355;
  return sqrt(min(c2(p-vec2(0,1)),c2(p-.5*max(p.x+p.y,0.))))*sign(p.x-p.y);
}`,ciel:`float az=atan(d.x,d.z),y=d.y;
      vec3 c=mix(vec3(1.1,.38,.26),vec3(.20,.018,.10),pow(clamp(y,0.,1.),.42));
      c=mix(c,vec3(.045,.004,.045),smoothstep(.35,1.,y));
      float ra=pow(.5+.5*sin(az*12.+sin(az*5.+t*.2)),3.);
      c+=vec3(.9,.42,.18)*ra*exp(-abs(y-.05)*3.2)*.42;
      vec2 g=vec2(az*3.1831,y*5.),id=floor(g),q=fract(g)-.5;
      float s=h21(id+3.),b=1.+.10*pow(abs(sin(t*2.2+s*6.)),8.);
      if(y>.12&&y<.95){
        float e=sdC((q-vec2((s-.5)*.4,-.24))/(.34*b*(.45+.55*s))+vec2(0,.0));
        float ew=fwidth(e)+.01;
        c+=step(.35,h21(id+9.))*((1.-smoothstep(.0,ew,e))*vec3(.85,.05,.22)*.55+(1.-smoothstep(.03,.03+ew,abs(e)))*vec3(1.5,.75,.28)*.5);
      }
      float hl=.045+.05*max(0.,1.-abs(fract(az*4.7746)-.5)*3.2)+.02*step(.5,fract(az*23.873));
      c=mix(vec3(.10,.012,.045),c,smoothstep(hl,hl+.004,y));
      c+=vec3(1.5,.85,.25)*exp(-abs(y-hl)*240.)*.7;
      c+=step(.9965,h21(floor(d.xz/(abs(y)+.4)*60.)))*vec3(1.3,.95,.5)*.6*smoothstep(.3,.6,y);
      return c;`,dom:`vec2 g=p*.36,id=floor(g),q=fract(g)-.5;
      float da=mod(id.x+id.y,2.);
      float ma=fbm(p*.9+fbm(p*1.7)*1.6);
      vec3 c=mix(vec3(.30,.025,.075),vec3(.62,.50,.42),da)*(.75+.5*ma)*(.45+.65*occ);
      float li=.5-max(abs(q.x),abs(q.y));
      c=mix(c,vec3(1.05,.62,.16)*(.5+.5*occ),1.-smoothstep(.012,.016+fwidth(g.x),li));
      float e=sdC((q+vec2(0,.24))/.42),ew=fwidth(e)+.01;
      c=mix(c,mix(vec3(.85,.52,.14),vec3(.50,.03,.10),da)*(.5+.6*occ),1.-smoothstep(0.,ew,e));
      float bt=fract(t*.55),on=exp(-abs(d-bt*26.)*1.6)*(1.-bt);
      c+=on*vec3(1.4,.16,.34)*.8;
      vec3 r=reflect(-V,N);
      r.y=abs(r.y)+.03;
      return c+ciel(11,normalize(r),t)*(.10+.4*pow(1.-max(dot(N,V),0.),4.));`,zone:`royaume`,lampe:118,sol:`#f0bccb`,debris:[`coeur`,`#ffffff`,{wx:0,wz:0}],prepare:(e,t)=>({m:function(e){let t=null,n=1e9;for(let r=0;r<12;r++){let i=r*Math.PI/12,a=Math.cos(i)*4.8,o=Math.sin(i)*4.8,s=_y(e.x,-Sv.x+2+Math.abs(a),Sv.x-2-Math.abs(a)),c=_y(e.z,-Sv.z+2+Math.abs(o),Sv.z-2-Math.abs(o)),l=[s+a,c+o,s-a,c-o],u=[0,2].map(t=>uy(l[t],l[t+1],e.y+.5)[0]),d=[0,2].map(e=>uy(l[e],l[e+1],Sv.h-3)[0]),f=Math.abs(u[0]-e.y)+Math.abs(u[1]-e.y)+(d[0]-u[0]+d[1]-u[1])*.4+W(s-e.x,c-e.z)*.3;f<n&&(n=f,t=[...l,...u].map(e=>Math.round(e*100)/100))}return t}(t)}),apercu:e=>[e.x+2.2,e.z+5.4,e.x-4.4,e.z+4.4,0,0],pas(e,t,n,r){if(!t.m)return;let i=e.rnd;t.n=2.35;let a=e.ban=i()<.7?1-(e.ban||0):e.ban||0;r({y0:`royaume`,c:a,x:t.m[a*2],y:t.m[4+a],z:t.m[a*2+1],r:2.9,tel:1.6,life:2.05,d:21})},prise:[`lucas-defaut-21`,null,null,.35],voix({F:e,ch:t,plus:n}){return t(e(`lowshelf`,240,7),e(`peaking`,1800,3)),n(.024,.4,.3),n(.26,.3,.4),{rate:.92}},decor({g:e,r:t,M:n,mk:r,cer:i,mr:a,col:o,liste:s,anime:c,X:l,G:u,D:d,fusion:f,drapeau:p}){let m=r(d.couronne,a,1,e=>{e.position.set(0,18.5,0),e.scale.setScalar(5.4)}),h=s(m,1),g=r(d.couronne,a,2,(e,t)=>{e.position.set(0,25,t?56:-56),e.rotation.x=t?-.16:.16,e.scale.setScalar(19)}),_=s(g,2),v=r(d.coeur,a,1,e=>{e.position.set(0,14,0),e.scale.setScalar(3.4)}),y=s(v,1),b=r(d.coeur,a,46,(e,n)=>{i(e,n,46,17,54,1.5+t()*20),e.scale.setScalar(.35+t()*t()*2.6)}),x=s(b,46);for(let e=0;e<46;e++)o(b,e,e%4?`#ffffff`:`#ffcf7a`);r(f([u.c(1.1,.5,28).translate(0,.25,0),u.c(.8,9,28).translate(0,4.9,0),u.c(1.05,.6,28).translate(0,9.6,0),...Array.from({length:12},(e,t)=>u.c(.08,8.6,6).translate(Math.cos(t*.5236)*.8,4.9,Math.sin(t*.5236)*.8))]),n(`#efe2cf`,.1,.3,`#1a0a0c`),18,(e,t)=>{let n=t/18*6.283;e.position.set(Math.cos(n)*24,0,Math.sin(n)*24),e.scale.setScalar(1.1)});for(let[t,n]of[[`algerie`,-1],[`pakistan`,1]]){let r=p(t,11,21);r.position.set(n*38,0,-8),r.rotation.y=n>0?-1.2:.35,n>0&&(r.position.z=8),e.add(r)}for(let t=0;t<12;t++){let n=(t+.5)/12*6.283,r=p(t%2?`algerie`:`pakistan`,2.6,6.6);r.position.set(Math.cos(n)*21,0,Math.sin(n)*21),r.rotation.y=-n+Math.PI/2,e.add(r)}e.mats=[`algerie`,`pakistan`].map(t=>{let n=p(t,2.1,4.9);return e.add(n),n}),e.pose=(t,n,r)=>{r?.m&&e.mats.forEach((e,i)=>{e.position.set(r.m[i*2]-t,r.m[4+i],r.m[i*2+1]-n),e.rotation.y=i*1.3})},e.chaque=()=>{let t=l.zr;e.mats.forEach((e,n)=>{e.toile.uniforms.l.value=t?t.c===n?1.7:.32:1})},e.anim=e=>{let t=l.bat=Math.max(0,(l.bat||0)-.035),n=1+.05*Math.sin(e*5.2)+t*.4;c(m,h,t=>{t.rotation.y=e*.25,t.position.y+=Math.sin(e*.8)*.4}),c(g,_,t=>{t.rotation.y=e*.08}),c(v,y,t=>{t.rotation.y=-e*.5,t.scale.setScalar(3.4*n)}),c(b,x,(n,r)=>{n.position.y+=Math.sin(e*r.v+r.h)*1.2,n.rotation.y=e*.5*r.v+r.h,n.scale.setScalar(r.s*(1+.1*Math.abs(Math.sin(e*2.6+r.h))+t*.3))})}}},corps:{ep:.324,ha:.13,deploie:[1.35,.45,1.05,1.35,.45,1.05]},icones:{brise:`<path d="M12 21C5 16 2.5 12.5 2.5 8.5A4.8 4.8 0 0 1 12 6.5a4.8 4.8 0 0 1 9.5 2C21.5 12.5 19 16 12 21zM12 6.5 9.5 10.5l4.5 2.5-3 4"/>`,battement:`<path d="M12 21C5 16 2.5 12.5 2.5 8.5A4.8 4.8 0 0 1 12 6.5a4.8 4.8 0 0 1 9.5 2C21.5 12.5 19 16 12 21zM2.5 12h5l2-3.5 3 6 2-2.5h7"/>`,tir:`<path d="M12 20C6 15.5 4 12.5 4 9.2A4 4 0 0 1 12 7.5a4 4 0 0 1 8 1.7c0 3.3-2 6.3-8 10.8z"/>`},mort:{coeur:`d'un cœur`,battement:`d'un Battement`},bot:{vtir:43},objets:()=>({mCoeur:new xd({color:`#ff3672`,metalness:.15,roughness:.12,emissive:`#ff1f5c`,emissiveIntensity:1.1})}),debris:({nu:e},t)=>({coeur:[e(`coeur`),t.mCoeur],moitieD:[e(`moitieD`),t.mCoeur],moitieG:[e(`moitieG`),t.mCoeur]}),pas(e,t,n){t.bat>0&&!t.mort&&(t.bat-=n)<=0&&a4(e,t)},image(e,t){e.zr=t.zones.find(e=>e.y0===`royaume`&&e.t<e.life)},actions:{brise:{pose:Ty.avant,faire(e,t,n){let r=e.vise(t,n,24);return e.zone(t,{y0:`coeur`,x:r.x,y:r.y+.5,z:r.z,r:2.9,tel:.6,life:1.05,d:28}),{q:r}},sonAvant(e,t){e.souffle(.6,t,300,1500,.6,1.5,`bandpass`,.4),o4(e,.7,t)}},battement:{pose:Ty.large,faire(e,t){return t.bat=.5,a4(e,t),{r:5.2}},sonAvant:(e,t,n)=>e.souffle(.5,n,160,900,.5,1)}},evenements:{bat(e,{X:t,A:n,vue:r,P:i,m:a,vibre:o}){let s=uy(i.x,i.z,i.y+.3)[0];o4(n,a?.9:.8,a?null:i),t.onde(i.x,s,i.z,6,`#ff4f86`,.5,3),t.dome(i.x,i.y+.9,i.z,5.2,`#ff4f86`,.4),t.flash(i.x,i.y+1.2,i.z,7,`#ff4f86`,2.6,.3),t.lance(`coeur`,i.x,i.y+1,i.z,14,9,{haut:3,p:()=>({s:.09+Math.random()*.12,vie:.7,g:3,wx:0,wz:0})}),a&&(r.secoue(.25),o([30,60,25]))},soin(e,{X:t}){for(let n=0;n<6;n++)t.deb.met(`coeur`,e.x+(Math.random()-.5),e.y+.4+Math.random(),e.z+(Math.random()-.5),0,2.4,0,{s:.11,vie:.9,g:-1,wx:0,wz:0,c:`#ffd0dc`})}},tirs:{coeur:{v:45,d:11.4,r:.4,vie:1,guide:1.9,couleur:`#ff4f86`,trainee:[[2.2,.3,.7],.12],trait:[2.4,.3,.8],forme:({nu:e},t)=>[e(`coeur`).scale(.25,.25,.25),t.mCoeur,60],tourne:(e,t,n)=>e.scale.setScalar(1+.16*Math.sin(n*22+t.n)),impact(e,t){e.lance(`coeur`,t.x,t.y,t.z,3,2.6,{p:{s:.07,vie:.6,g:3,wx:0,wz:0}}),e.anneau(t.x,t.y,t.z,.7,`#ff4f86`,.22,2)}}},zones:{coeur:{partout:1,frappe(e,t,n,r,i){n2(t,n,r)&&i(n,1)&&e.dit({k:`gel`,id:n.id,t:1.1})},danger:r2,cree(e,t,n,r,i){let{D:a,matRobot:o}=e.o;s2(e,t,n,r,i,c2(n)),t.c=i(a.coeur,o(),1,1,1,.9)},anime(e,t,n,{t:r,u:i,ap:a}){let o=Math.min(1,i*1.5),s=1+.12*Math.abs(Math.sin(r*13))*i;if(t.c.visible=a<0,t.c.scale.setScalar((1-(1-o)**3)*1.45*s+.001),t.c.rotation.y=n.t*2.4,t.c.position.y=.7+Math.sin(o*1.57)*.5+(i>.8?(Math.random()-.5)*.14:0),e.flash(n.x,n.y+1,n.z,5,`#ff4f86`,i,.06),Math.random()<.5){let t=G(6.28);e.add.met(n.x+Math.cos(t)*n.r,n.y+G(0,2),n.z+Math.sin(t)*n.r,-Math.cos(t)*9,0,-Math.sin(t)*9,{k:1,r:.03,vie:.26,c:[2.4,.4,.9]})}},eclate(e,t){let{x:n,y:r,z:i}=t;for(let[a,o]of[[`moitieD`,1],[`moitieG`,-1]]){let s=t.t*2.4;e.deb.met(a,n,r+1.2,i,Math.cos(s)*4*o,4,-Math.sin(s)*4*o,{s:1.45,vie:1,ry:s,rx:0,rz:0,wx:1,wy:0,wz:-4*o})}e.lance(`coeur`,n,r+1.2,i,14,9,{haut:7,p:()=>({s:G(.08,.2),vie:G(.6,1.1)})}),e.dome(n,r+.8,i,t.r*1.15,`#ff4f86`,.45),e.onde(n,uy(n,i,r+.3)[0],i,t.r*1.5,`#ff4f86`,.55),e.gerbe(n,r+1,i,40,[1,.25,.5],13),e.flash(n,r+1.2,i,9,`#ff4f86`,4,.35)},son(e,t){e.joue(`verreL`,1,t,.7),e.joue(`verre`,.9,t,1.1),e.grain(.8,t,`crepite`,.4,4200,{g:12}),e.corps(1,t,130,26,.5)}},royaume:{frappe:(e,t,n,r,i)=>r>t.r&&i(n,1),danger:i2,alerte:(e,t)=>t&&[e.c?`Sous le drapeau du Pakistan !`:`Sous le drapeau de l'Algérie !`,1.6],cree(e,t,n,r,i){t.d=i(e.gd.disque,e.sol(`#ff4f86`,`k=smoothstep(.1049,.1074,r)*(1.-smoothstep(.42,.55,r))*(.05+.32*u*step(.55,fract(r*9.-t*.9)))+(1.-smoothstep(.0,.005,abs(r-.1074)))*.9+step(r,.1049)*.14;`),27,1,27),e.colonne(n.x,n.y,n.z,n.r,9,n.c?`#7dffb0`:`#c8ffd8`,n.tel+.3,{i:1.3})},eclate(e,t){let{x:n,y:r,z:i}=t;e.bat=1;for(let t=0;t<3;t++)e.onde(e.decoG.position.x,r,e.decoG.position.z,6+t*4.5,t%2?`#e8b63c`:`#ff4f86`,.5+t*.16,2);e.dome(n,r,i,t.r*1.1,t.c?`#3dff94`:`#d8ffe4`,.7),e.flash(n,r+6,i,22,`#ff4f86`,2.4,.35),e.lance(`coeur`,e.decoG.position.x,r+.4,e.decoG.position.z,26,3,{etale:12,haut:8,p:()=>({s:G(.12,.34),vie:G(.8,1.4),g:4,wx:0,wz:0})})},son(e){o4(e,1.2,null),e.joue(`pot`,.5,null,.4)}}}},c4=[`salade`,`tomate`,`oignon`],l4={salade:`#7fe04a`,tomate:`#ff4a32`,oignon:`#d79bff`},u4=1.7,d4=.75,f4=6,p4=e=>e.a+e.s*u4*Math.max(0,e.t-e.tel),m4=(e,t)=>{let n=t.x-e.x,r=t.z-e.z,i=p4(e),a=((Math.atan2(r,n)-i)*e.s%Math.PI+Math.PI)%Math.PI;return[Math.abs(r*Math.cos(i)-n*Math.sin(i)),a]},h4=(e,t,n,r,i,a,o,s,c)=>e.lance(t,n,r,i,a,o,{p:()=>({s:G(s*.6,s),vie:G(.5,1),g:11}),...c}),g4={n:`Kenan`,titre:`Le Délégué`,hp:106,vit:1,taille:1.01,c:{base:`#c9202b`,accent:`#f3e9d6`,sombre:`#1b1a21`,metal:`#b7bcc6`,lumiere:`#35e0d0`,rouge:`#a65a28`},e:`#ff4a3a`,tir:{n:`Salade, tomate, oignon`,d:`Dans cet ordre : la salade file vite, la tomate tape fort, l’oignon pique et ralentit.`,cad:.3,projectile:`salade`,matiere:[`crepite`,2100],lance(e,t,n){t.plat=((t.plat??-1)+1)%3,e.tire(t,c4[t.plat],n,{lat:t.main?.3:-.3})},sonAvant(e,t,n){e.souffle(t*.5,n,900,2400,.1,1.1),e.joue(`air`,t*.5,n,G(1.2,1.6)),e.joue(`mou`,t*.3,n,G(1.3,1.8))}},a1:{n:`Sauce piquante`,cd:8,i:`sauce`,d:`Une flaque de sauce tombe sur l'endroit visé et brûle ceux qui marchent dedans.`},a2:{n:`Prise de parole`,cd:10,i:`parole`,d:`Le délégué prend la parole : les adversaires proches reculent et ralentissent, les tirs sont balayés.`},ter:{tr:1,jp:`Büyük Döner Meclisi`,ro:`Büyük Döner Meclisi`,n:`Le Conseil du Grand Kebab`,d:`Une broche géante tourne sur le Bosphore : ses deux flammes balaient toute la salle.`,contre:`Esquive à travers la flamme quand elle arrive sur toi.`,glsl:`
float et8(vec2 p){
  p=abs(p);
  return min(max(p.x,p.y),(p.x+p.y)*.7071);
}`,ciel:`float az=atan(d.x,d.z),y=d.y;
      vec3 c=mix(vec3(1.5,.52,.16),vec3(.10,.34,.42),smoothstep(0.,.34,y));
      c=mix(c,vec3(.012,.045,.11),smoothstep(.28,.95,y));
      c+=vec3(.9,.28,.10)*smoothstep(.45,.85,fbm(vec2(az*3.,y*13.-t*.03)))*exp(-abs(y-.17)*7.)*.7;
      vec2 g=vec2(az*22.,y*46.),id=floor(g),q=fract(g);
      float li=h21(vec2(id.y,7.)),def=floor(t*(1.5+li*3.)+li*40.);
      float on=step(.52,h21(vec2(id.x+def,id.y)))*step(.55,li)*step(.40,y)*step(y,.86);
      c+=on*step(.2,q.x)*step(.35,q.y)*step(q.y,.75)*vec3(.05,.55,.50)*.55;
      float co=.055+.035*fbm(vec2(az*4.,2.))+.022*step(.45,h21(vec2(floor(az*34.),3.)));
      vec3 ville=vec3(.075,.035,.06);
      vec2 f=vec2(az*170.,y*210.);
      ville+=step(.80,h21(floor(f)))*step(max(abs(fract(f.x)-.5),abs(fract(f.y)-.5)),.32)*vec3(1.5,.85,.30);
      c=mix(ville,c,smoothstep(co,co+.003,y));
      float u=abs(fract(az*.31831+.25)-.5)*3.1416,ta=abs(u-.42);
      float cable=u<.42?.075+.62*u*u:.184-.30*(u-.42);
      float noir=1.-smoothstep(.0035,.0055,abs(y-.062));
      noir=max(noir,(1.-smoothstep(.007,.009,ta))*step(y,.192));
      noir=max(noir,(1.-smoothstep(.0016,.003,abs(y-cable)))*step(.062,y)*step(u,.80));
      noir=max(noir,step(.86,fract(u*60.))*step(y,cable)*step(.062,y)*step(u,.78)*.65);
      c=mix(c,vec3(.05,.02,.045),noir);
      c+=vec3(1.6,.35,.22)*exp(-(ta*ta+(y-.196)*(y-.196))*26000.)*2.5;
      c+=vec3(.25,1.3,1.2)*(1.-smoothstep(.002,.005,abs(y-cable)))*step(.86,fract(u*40.))*step(u,.78)*step(.062,y);
      if(y<.035){
        float v=vn(vec2(az*60.,y*420.+t*1.6));
        c=mix(vec3(.02,.13,.17),vec3(1.4,.52,.18),v*v*.65);
      }
      return c;`,dom:`vec2 g=p*.42,id=floor(g),q=fract(g)-.5;
      float e=et8(q),w=fwidth(g.x)+.004;
      vec3 bl=vec3(.150,.140,.115),cob=vec3(.004,.016,.085),tur=vec3(.005,.115,.125),rg=vec3(.20,.013,.010);
      vec3 c=mix(cob,bl,1.-smoothstep(.36,.36+w,e));
      c=mix(c,tur,1.-smoothstep(.27,.27+w,e));
      c=mix(c,bl,1.-smoothstep(.235,.235+w,e));
      float a=atan(q.y,q.x),pe=.105+.075*abs(cos(a*4.));
      c=mix(c,mix(rg,cob,mod(id.x+id.y,2.)),1.-smoothstep(pe,pe+w,length(q)));
      c=mix(c,bl,1.-smoothstep(.045,.045+w,length(q)));
      float co=length(abs(q)-.5);
      c=mix(c,rg,1.-smoothstep(.11,.11+w,co));
      c*=(.30+.70*occ)*(.88+.18*vn(p*3.));
      float tr=1.-smoothstep(.006,.012+w,abs(e-.36));
      c+=tr*vec3(.05,1.1,1.)*pow(.5+.5*sin(d*.7-t*3.4+h21(id)*1.6),6.)*.45;
      c+=vec3(1.3,.36,.08)*exp(-d*.30)*(.14+.08*sin(t*7.));
      vec3 r=reflect(-V,N);
      r.y=abs(r.y)+.05;
      return c+ciel(12,normalize(r),t)*(.05+.26*pow(1.-max(dot(N,V),0.),4.));`,zone:`broche`,lampe:128,sol:`#d9b9a0`,debris:[`tomate`,`#ffffff`],pas(e,t,n,r){let i=e.rnd;t.n=2.95,t.i=(t.i??-1)+1,r({y0:`broche`,x:t.x,y:0,z:t.z,r:t.r,a:Math.round(i()*628)/100,s:i()<.5?1:-1,c:t.i%3,tel:.95,life:2.85,d:20})},prise:[`kenan-piston-21`,null,null,.35],voix({F:e,ch:t,plus:n}){return t(e(`highpass`,150),e(`peaking`,1500,5),e(`lowshelf`,260,3)),n(.06,.32,.3),n(.21,.2,.4),{rate:.97}},decor({g:e,r:t,M:n,mk:r,cer:i,col:a,liste:o,anime:s,X:c,gd:l,G:u,fusion:d,drapeau:f}){let p=[`#7a3d1c`,`#94501f`,`#a9642b`,`#6a3218`,`#b8733a`],m=n(`#ffffff`,.05,.55,`#1c0803`),h=n(`#c9ced8`,1,.22),g=(e,n,r,i)=>Array.from({length:e},(a,o)=>{let s=o/(e-1);return{k:n,y:s*r,s:i*(.52+.48*s**.8)*(.93+t()*.12),a:t()*6.28,i:t()*.09}}),_=new mi,v=g(30,0,13,4.6),y=r(u.c(1,.56,26,.95),m,v.length,(e,n)=>{let r=v[n];e.position.set((t()-.5)*.25,r.y,(t()-.5)*.25),e.rotation.set(r.i,r.a,r.i*.6),e.scale.set(r.s,1,r.s)});v.forEach((e,t)=>a(y,t,vy(p))),_.add(y),_.add(new ec(u.c(.2,22,12).translate(0,7,0),h),new ec(u.c(.8,.3,32).translate(0,-1,0),n(`#2a2d35`,.6,.5)));for(let[e,t,n]of[[`Tomate`,14.6,2.3],[`Oignon`,16.6,2]]){let r=new ec(l[`g`+e],l[`m`+e]);r.position.y=t,r.scale.setScalar(n),e===`Oignon`&&(r.rotation.x=1.57),_.add(r)}_.position.y=10.5,e.add(_);let b=Array.from({length:9},(e,t)=>{let n=t/9*6.283+.35;return[Math.cos(n)*33,Math.sin(n)*33,n]}),x=b.flatMap((e,t)=>g(13,t,5,1.7)),S=r(u.c(1,.5,18,.95),m,x.length,(e,t)=>{let n=x[t];e.position.set(b[n.k][0],(2+n.y)*2.1,b[n.k][1]),e.rotation.set(n.i,n.a,0),e.scale.set(n.s*2.1,2.1,n.s*2.1)}),C=o(S,x.length);x.forEach((e,t)=>a(S,t,vy(p)));let w=(e,t)=>r(e,t,9,(e,t)=>{e.position.set(b[t][0],0,b[t][1]),e.rotation.y=-b[t][2]+Math.PI/2,e.scale.setScalar(2.1)});w(d([u.b(6,1.5,3.4,0,.75,0),u.b(6,7.6,.4,0,5.2,2.4),u.b(6.4,.35,5,0,9,.2),u.c(.12,8,8).translate(0,5,0)]),n(`#3b3f48`,.9,.35));let T=n(`#30100a`,.2,.6,`#ff4a12`);w(d([0,1,2,3].map(e=>u.b(4.6,.7,.16,0,2.9+e*1.35,2.12))),T);for(let[e,t]of[[`#c9202b`,0],[`#f3e9d6`,1]])w(d([0,1,2,3].map(e=>u.b(.8,.12,2.2,-2.8+(e*2+t)*.8,8.7,-2.9).rotateX(0))),n(e,0,.8,`#120405`));let E=[`Salade`,`Tomate`,`Oignon`].map((e,n)=>{let a=r(l[`g`+e],l[`m`+e],11,(e,r)=>{i(e,r+n/3,11,16,46,4+t()*18),e.rotation.set(t()*6,t()*6,0),e.scale.setScalar(.8+t()*1.8)});return[a,o(a,11)]}),D=[`#c9202b`,`#2fc7c0`,`#f3b13c`,`#f3e9d6`,`#1d4fb0`],ee=r(new id([.25,.5,.95,1.35,1.55,1.5,1.2,.7,.01].map((e,t)=>new B(e,-1.7+t*.44)),24),n(`#ffffff`,0,.6,`#1d1208`),10,(e,n)=>{i(e,n,10,48,80,20+t()*22),e.scale.setScalar(2.2+t()*2)}),O=o(ee,10),k=r(u.b(.62,.45,.62,0,-2.45,0),n(`#7a4a22`,0,.9),10,(e,t)=>{e.position.copy(O[t].p),e.scale.setScalar(O[t].s)}),A=o(k,10);O.forEach((e,t)=>{a(ee,t,D[t%D.length]),A[t].h=e.h,A[t].v=e.v});for(let t of[-1,1]){let n=f(`turquie`,10,21);n.position.set(t*38,0,t*9),n.rotation.y=t>0?-1.2:.35,e.add(n)}for(let t=0;t<9;t++){let n=(t+.5)/9*6.283+.35,r=f(`turquie`,2.6,6.6);r.position.set(Math.cos(n)*21,0,Math.sin(n)*21),r.rotation.y=-n+Math.PI/2,e.add(r)}let te=1,j=.5;e.chaque=(e,t)=>{let n=c.zk;n&&(te=n.s),j+=((n?n.t>n.tel?u4:.9:.5)-j)*Math.min(1,t*5),_.rotation.y-=te*j*t,T.emissiveIntensity=1.5+.35*Math.sin(e*6)+(n?.8:0)},e.anim=e=>{s(S,C,(t,n,r)=>{t.rotation.y=e*.7+x[r].k,t.scale.y=2.1});for(let[t,n]of E)s(t,n,(t,n)=>{t.position.y+=Math.sin(e*n.v+n.h)*1.3,t.rotation.x+=e*.25*n.v,t.rotation.y+=e*.35});for(let[t,n]of[[ee,O],[k,A]])s(t,n,(t,n)=>{t.position.y+=Math.sin(e*.3*n.v+n.h)*2.4})}}},corps:{ep:.309,ha:.12687,deploie:[1.5,.2,.5,1.5,.2,.5]},icones:{sauce:`<path d="M9 9h6l1.5 3v8a1.5 1.5 0 0 1-1.5 1.5H9A1.5 1.5 0 0 1 7.5 20v-8zM10 9V6.5h4V9M12 6.5V2.5M12 13.5c1.8 1.6 1.8 4.5 0 4.5s-1.8-2.9 0-4.5z"/>`,parole:`<path d="M3 10v4h3.5l6 4.5v-13L6.5 10zM15.5 9.5a4 4 0 0 1 0 5M18 7a7.5 7.5 0 0 1 0 10M7 14.5V19h2.5v-3"/>`,tir:`<circle cx="8" cy="9" r="5"/><path d="M8 4.5V2.5M6.5 3.5 8 4.5l1.5-1"/><circle cx="16" cy="16" r="5.5"/><circle cx="16" cy="16" r="3.2"/><circle cx="16" cy="16" r="1"/>`},mort:{salade:`à coups de salade`,tomate:`d'une tomate`,oignon:`d'un oignon`,flaque:`à la Sauce piquante`,parole:`d'une Prise de parole`,Tbroche:`à la grande broche`},bot:{vtir:46,a2:e=>e<5.6},objets(){let e=(e,t)=>{e=e.index?e.toNonIndexed():e;let n=new H(t),r=e.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)i.set([n.r,n.g,n.b],e*3);return e.setAttribute(`color`,new no(i,3)),e},t=e=>{let t=new bo;for(let n of[`position`,`normal`,`color`]){let r=e.map(e=>e.attributes[n].array),i=new Float32Array(r.reduce((e,t)=>e+t.length,0)),a=0;for(let e of r)i.set(e,a),a+=e.length;t.setAttribute(n,new no(i,3))}return t},n=(e,t)=>new xd({vertexColors:!0,roughness:.35,metalness:0,emissive:e,emissiveIntensity:t,side:2}),r=(t,n,r,i)=>{let a=new ou(t,40,0).rotateX(-Math.PI/2),o=new sd(.02,t,40,4).rotateX(-Math.PI/2),s=o.attributes.position;a.dispose();for(let e=0;e<s.count;e++){let i=s.getX(e),a=s.getZ(e),o=Math.hypot(i,a)/t,c=Math.atan2(a,i)+r;s.setXYZ(e,i*(1+.1*Math.sin(c*9)*o),n+o*o*(.28+.13*Math.sin(c*7)+.06*Math.sin(c*13)),a*(1+.1*Math.sin(c*9)*o))}return o.computeVertexNormals(),e(o,i)},i=Array.from({length:5},(t,n)=>e(new cu(.11,.5,5).rotateZ(-1.35).translate(.24,.8,0).rotateY(n*1.2566),`#3d9a2c`));return{gSalade:t([r(1,-.25,0,`#3f9e2a`),r(.78,-.1,1.3,`#6cc63c`),r(.5,.05,2.4,`#c4ec86`)]),gTomate:t([e(new cd(.95,22,14).scale(1,.84,1),`#e3240f`),...i,e(new su(.06,.09,.3,6).translate(0,.92,0),`#2f7d22`)]),gOignon:t([[.9,`#b04fd0`],[.66,`#f0dcf7`],[.43,`#cf8fe4`],[.21,`#f6ebfa`]].map(([t,n])=>e(new ud(t,.095,8,30).scale(1,1,1.9),n))),mSalade:n(`#2f8a18`,.45),mTomate:n(`#d01c08`,.5),mOignon:n(`#8a4aa8`,.4)}},debris:(e,t)=>({salade:[t.gSalade,t.mSalade],tomate:[t.gTomate,t.mTomate],oignon:[t.gOignon,t.mOignon]}),image(e,t){e.zk=t.zones.find(e=>e.y0===`broche`&&e.t<e.life)},actions:{sauce:{pose:Ty.avant,faire(e,t,n){let r=e.vise(t,n,22);return e.zone(t,{y0:`flaque`,x:r.x,y:Cy(r),z:r.z,r:3.4,tel:.4,life:3.6,d:3.5,tick:.3}),{q:r}},image(e,{X:t,vx:n,vy:r,vz:i}){let a=e.q;for(let e=0;e<14;e++){let o=e/14;t.add.met(n+(a.x-n)*o,r+(a.y-r)*o+Math.sin(o*3.14)*1.4,i+(a.z-i)*o,(a.x-n)*.6,2,(a.z-i)*.6,{k:1,r:.07,vie:.3,c:[2.4,.4,.08],g:10})}},sonAvant(e,t,n){e.joue(`mou`,.9,n,.6),e.souffle(.7,n,1600,240,.4,1.4),e.grain(.6,n,`crepite`,1.4,3200,{dans:.35,g:10})}},parole:{pose:Ty.large,faire(e,t){let n=e2(e,t,`parole`,{r:6,d:21,pousse:15,haut:5});return e.auth&&e.autour(t.x,t.y+.8,t.z,6,n=>{e.ennemi(t,n)&&!(n.inv>0)&&n.esq<=0&&e.dit({k:`gel`,id:n.id,t:1.3})}),n},image(e,t){let{X:n,P:r,vue:i,m:a}=t;o2(e,t,e=>{for(let t=0;t<3;t++)n.onde(r.x,e,r.z,3+t*1.7,t%2?`#35e0d0`:`#f3e9d6`,.4+t*.14,2)},1.6,.5),n.dome(r.x,r.y+.9,r.z,6,`#35e0d0`,.45),a&&i.secoue(.3)},sonAvant(e,t,n){e.corps(.35,n,1900,2300,.12,`triangle`,.3),e.souffle(1,n,500,1700,.5,2.4),e.corps(.9,n,170,40,.45,`sine`,.3),e.joue(`plaqueL`,.5,n,.7)}}},tirs:{salade:{v:56,d:9.8,r:.38,vie:.95,couleur:l4.salade,trainee:[[.5,1.7,.25],.09],trait:[.6,1.8,.3],forme:(e,t)=>[t.gSalade.clone().scale(.3,.3,.3),t.mSalade,40],tourne:(e,t,n)=>e.rotateY(t.n+n*15),impact:(e,t)=>h4(e,`salade`,t.x,t.y,t.z,4,3,.13),son:(e,t)=>e.joue(`neige`,.4,t,G(1.3,1.7))},tomate:{v:42,d:15,r:.38,vie:1.1,couleur:l4.tomate,marque:[.34,0],trainee:[[2,.25,.1],.12],trait:[2,.3,.12],forme:(e,t)=>[t.gTomate.clone().scale(.21,.21,.21),t.mTomate,40],tourne:(e,t,n)=>e.rotateX(t.n+n*11),impact(e,t){h4(e,`tomate`,t.x,t.y,t.z,4,4,.08),e.gerbe(t.x,t.y,t.z,14,[.9,.09,.03],6),e.anneau(t.x,t.y,t.z,.9,l4.tomate,.24,2)},son:(e,t)=>e.joue(`mou`,.7,t,G(1,1.4))},oignon:{v:48,d:9.8,r:.4,vie:1,gel:.7,couleur:l4.oignon,trainee:[[1.2,.6,1.7],.1],trait:[1.3,.7,1.8],forme:(e,t)=>[t.gOignon.clone().scale(.27,.27,.27),t.mOignon,40],tourne:(e,t,n)=>e.rotateZ(t.n+n*13),impact(e,t){h4(e,`oignon`,t.x,t.y,t.z,3,3,.12),e.fumee(t.x,t.y,t.z,3,[.86,.78,.9],.5,.8,.8,.28)},son:(e,t)=>e.joue(`planche`,.35,t,G(1.7,2.1))}},zones:{flaque:{dedans:(e,t,n)=>n.y-t.y<1.1&&n.y-t.y>-1.5,danger:r2,cree(e,t,n,r,i){s2(e,t,n,`#ff3a14`,i,.15),t.f=i(e.gd.disque,new xd({color:`#7d0f06`,roughness:.12,metalness:.1,emissive:`#5a0a02`,emissiveIntensity:.4,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-3}),.01,1,.01,.14),t.jete=t.f.material},anime(e,t,n,{ap:r,fin:i}){let a=r>0?1-(1-Math.min(1,r*5))**3:0;if(t.f.scale.set(n.r*.97*a+.001,1,n.r*.97*a+.001),t.f.material.opacity=Math.min(.88,i*3),r>0)for(let t=0;t<4*e.q.dens;t++){let t=G(6.28),r=Math.sqrt(G())*n.r;e.add.met(n.x+Math.cos(t)*r,n.y+.1,n.z+Math.sin(t)*r,0,G(1.5,4),0,{k:1,r:.035,vie:.4,c:[2.6,.7,.12]})}},eclate(e,t){e.onde(t.x,t.y,t.z,t.r*1.3,`#ff4a1a`,.45),e.gerbe(t.x,t.y+.3,t.z,34,[1,.16,.03],9),e.flash(t.x,t.y+1,t.z,7,`#ff4a1a`,2.4,.3)}},broche:{pas(e,t,n,r,i){if(!(t.t<=t.tel))for(let r of e.vivants())e.ennemi(n,r)&&!t[`v`+r.id]&&e.dansTer(r)&&r.y<f4&&W(r.x-t.x,r.z-t.z)>.8&&m4(t,r)[0]<1&&(t[`v`+r.id]=1,i(r,1)&&e.impulsion(r,0,7,0))},danger(e,t,{S:n,L:r,l:i,i:a}){if(!n.dansTer(t)||e[`v`+t.id])return;let[o,s]=m4(e,t),c=t.x-e.x,l=t.z-e.z;if(e.t>e.tel&&o<1.9&&s<1.2&&!e[`e`+t.id]&&(e[`e`+t.id]=1,G()<r.esq*.6&&a.ne++),G()>r.tech*.7)return;let u=i>3.4?.9:0;return[-l*e.s-c*u,c*e.s-l*u]},alerte:(e,t)=>t&&[`Service ${c4[e.c]} ! Esquive la flamme`,1.4],cree(e,t,n,r,i){t.d=i(e.gd.plan,e.sol(`#ff6a1e`,`vec2 q=abs(p)*2.;k=(.16+.55*u)*(1.-smoothstep(.75,1.,q.y))+.5*step(q.x,u)*step(q.y,.18);`),n.r*2,1,d4*2,uy(n.x,n.z,1)[0]+.17),t.fl=i(e.gd.disque,e.sol(l4[c4[n.c]],`float s=${n.s>0?`1.`:`-1.`},a=atan(p.y,p.x)*s,b=fract(a*2.5465+r*3.-t*1.8);k=step(.10,r)*(1.-smoothstep(.97,1.,r))*smoothstep(.72,.98,b)*.30+(1.-smoothstep(.0,.008,abs(r-.32)))*.6;`),n.r,1,n.r,uy(n.x,n.z,1)[0]+.16),t.r=i(e.gd.rideauFeu??=new od(1,1,1,1).translate(0,.5,0),e.sol(`#ff5a14`,`float h=clamp(w.y/${f4.toFixed(1)},0.,1.),l=length(w.xz-vec2(${n.x.toFixed(2)},${n.z.toFixed(2)}));
            float s=.5+.25*sin(l*5.+t*6.)+.25*sin(l*11.3-t*9.+w.y*1.4);
            k=smoothstep(h,h+.35,(.45+.62*s)*a)*(.30+.55*s)*smoothstep(.3,1.4,l);`),n.r*2,f4,1,0),t.r.visible=!1},anime(e,t,n,{t:r,u:i,ap:a,fin:o}){let s=p4(n),c=a>0;t.d.rotation.y=t.r.rotation.y=-s,t.r.visible=c;for(let e of[t.fl,t.r]){let t=e.material.uniforms;t.u.value=i,t.t.value=r,t.a.value=c?Math.min(1,a*6,o*6):1}let l=(c?16:5)*e.q.dens;for(let t=0;t<l;t++){let t=G(-n.r,n.r),r=n.x+Math.cos(s)*t,i=n.z+Math.sin(s)*t;e.add.met(r,uy(r,i,f4)[0]+.1,i,-Math.sin(s)*n.s*4,G(3,c?13:5),Math.cos(s)*n.s*4,{k:1,r:c?.07:.035,vie:.35,c:Math.random()<.75?[2.8,.8,.12]:[2.8,2,.6]})}if(c)for(let t of[-1,1])e.flash(n.x+Math.cos(s)*7*t,2,n.z+Math.sin(s)*7*t,8,`#ff6a1e`,1.5*Math.min(1,o*5),.06)},eclate(e,t){let n=uy(t.x,t.z,1)[0];e.colonne(t.x,n,t.z,1.6,11,`#ff6a1e`,.7),e.onde(t.x,n,t.z,7,`#ff8a3a`,.5),e.flash(t.x,n+5,t.z,20,`#ff6a1e`,2.2,.35),e.lance(c4[t.c],t.x,n+9,t.z,26,3,{etale:11,haut:1,p:()=>({s:G(.16,.42),vie:G(1.1,1.8),g:12,sol:n+.15})})},son(e,t){e.souffle(1.1,null,140,1300,2.7,.7,`bandpass`,.9),e.grain(.9,null,`crepite`,2.4,2600,{dans:.4,g:10}),e.joue(`grince`,.7,null,.5),e.corps(.8,null,70,30,1.2,`sine`,.2),e.joue([`neige`,`mou`,`planche`][t.c],.8,null,.8,{dans:.9})}}}},_4=2.4,v4=3.6,y4=[[`BLEUE`,`#2f8cff`],[`JAUNE`,`#ffd21f`],[`VERTE`,`#3fdc4a`],[`ROSE`,`#ff5fc8`]],b4=(e,t)=>((e+2*t)%4+4)%4,x4=(e,t)=>{for(let n of[-.3,.3])for(let r of[-.3,.3])if(b4(Math.floor((t.x-e.x+n)/_4),Math.floor((t.z-e.z+r)/_4))===e.c)return!0;return!1},S4=18,C4=(e,t,n=1)=>{let r=[],i=[],a=[],o=Math.max(...e.map(e=>e.length)),s=e.length;e.forEach((e,c)=>[...e].forEach((e,l)=>{if(!t[e])return;let u=new iu(1,1,n).toNonIndexed().translate(l-o/2+.5,s/2-c-.5,0),d=new H(t[e]);r.push(...u.attributes.position.array),i.push(...u.attributes.normal.array);for(let e=0;e<u.attributes.position.count;e++)a.push(d.r,d.g,d.b)}));let c=new bo;for(let[e,t]of[[`position`,r],[`normal`,i],[`color`,a]])c.setAttribute(e,new ao(t,3));return c},w4=(e,t,n,r)=>{let a=document.createElement(`canvas`);a.width=e,a.height=t,n(a.getContext(`2d`));let o=new eu(a);return o.colorSpace=ht,r?o.magFilter=i:o.anisotropy=4,o},T4=(e=1)=>{let t=new iu(e,.6,1),n=t.attributes.position,r=t.attributes.uv;for(let e=0;e<n.count;e++)n.getY(e)>0&&n.setXYZ(e,n.getX(e)-Math.sign(n.getX(e))*.13,n.getY(e),n.getZ(e)*.76),(e<8||e>15)&&r.setXY(e,.02,.02);return t.computeVertexNormals(),t.rotateX(Math.PI/2)},E4=(e,t)=>{let n=w4(128,128,n=>{n.fillStyle=`#1b1d27`,n.fillRect(0,0,128,128),n.strokeStyle=t,n.lineWidth=7,n.strokeRect(9,9,110,110),n.fillStyle=`#fff`,n.font=`700 82px Saira, Arial, sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,64,70)});return new xd({map:n,emissiveMap:n,emissive:`#ffffff`,emissiveIntensity:1.1,roughness:.4})},e3=[`..ddddd..`,`.dcccccd.`,`.....mdcd`,`....mn.cd`,`...mn..cd`,`..mn...cd`,`.mn.....d`,`mn.......`,`n........`],t3=[`.......dd`,`......dcd`,`.....dcd.`,`k...dcd..`,`kk.dcd...`,`.kkcd....`,`..kkk....`,`.mn.kk...`,`mn.......`],n3={d:`#1fb9b0`,c:`#8dfff2`,m:`#8a5a2c`,n:`#5a3818`,k:`#2a6f73`},r3=(e,t,n,r)=>{let i=e.sol(t,n);return i.blending=1,i.fragmentShader=i.fragmentShader.replace(`c*2.2`,`c*1.15`),i.vertexShader=`varying vec2 p;varying vec3 w;uniform float u;void main(){p=position.xz;vec3 q=position;${r?`q.y*=u;`:``}w=(modelMatrix*instanceMatrix*vec4(q,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,i},i3=`fract(sin(dot(b,vec2(12.9898,78.233)))*43758.5453)`,K={karim:l2,sied:d2,lame:f2,pole:p2,piston:g2,givre:y2,bobine:x2,ressort:C2,dylan:t4,vatsan:i4,lucas:s4,kenan:g4,houssam:{n:`Houssam`,titre:`Le Geek`,hp:100,vit:1.02,taille:1,c:{base:`#6b4527`,accent:`#4fb82e`,sombre:`#16171f`,metal:`#aab2bf`,lumiere:`#4ff0e6`,bleu:`#3f7dff`,rouge:`#ff3fc4`},e:`#52e64a`,tir:{n:`Touches de clavier`,d:`Des touches Z, Q, S, D en rafale. La cinquième est Entrée : plus grosse, elle repousse.`,cad:.24,projectile:`touche`,matiere:[`cran`,2700],lance(e,t,n){t.frappe5=((t.frappe5??-1)+1)%5,e.tire(t,t.frappe5===4?`entree`:`touche`,n,{lat:t.main?.3:-.3})},sonAvant(e,t,n){e.joue(`clic`,t*.9,n,G(1.1,1.7)),e.joue(`planche`,t*.3,n,G(1.9,2.5))}},a1:{n:`Bloc de TNT`,cd:8,i:`tnt`,d:`Un bloc de TNT tombe sur l'endroit visé, clignote, puis fait tout sauter.`},a2:{n:`Ctrl + Z`,cd:12,i:`annule`,d:`Tu annules : retour où tu étais il y a 3 secondes, avec une partie de ta vie. Un bug explose au départ.`},ter:{jp:`無限サーバー`,ro:`Mugen sābā`,n:`Le Serveur Infini`,d:`Un monde tout en blocs, dans son PC géant : le sol se change en lave, sauf une couleur.`,contre:`Cours sur une dalle de la couleur annoncée.`,glsl:`
vec3 bloc(vec2 q,float herbe){
  vec2 id=floor(q*8.);
  float n=h21(id),h=floor(h21(vec2(id.x,3.))*2.)+1.;
  vec3 c=mix(vec3(.17,.085,.038),vec3(.27,.145,.07),n);
  return mix(c,mix(vec3(.07,.27,.035),vec3(.15,.46,.07),n),herbe*step(7.-h,mod(id.y,8.)));
}`,ciel:`float az=atan(d.x,d.z)/6.28318,y=d.y;
      vec3 c=mix(vec3(.50,.80,1.25),vec3(.07,.27,.92),smoothstep(0.,.75,y));
      vec2 s=abs(vec2((az-.12)*6.28318*sqrt(max(0.,1.-y*y)),y-.52));
      float q=max(s.x,s.y);
      c+=vec3(1.3,1.05,.45)*exp(-q*7.)*.5;
      c=mix(c,vec3(3.2,2.9,1.7),step(q,.085));
      if(y>.05){
        vec2 n=floor((d.xz/(y+.05)*2.6+vec2(t*.10,0.))*2.);
        float o=step(.56,fbm(n*.16)),b=step(.56,fbm((n+vec2(1.,1.))*.16));
        c=mix(c,mix(vec3(.72,.82,1.),vec3(1.35),b),o*smoothstep(.05,.22,y)*.92);
      }
      for(int i=0;i<3;i++){
        float k=float(i),N=170.-k*45.,x=floor(az*N),e=6.28318/N;
        float h=(floor(vn(vec2(x*.11+k*9.,k*5.))*(13.-k*2.5))+2.)*e*(.75-k*.05);
        if(y<h){
          vec2 g=vec2(az*N,y/e);
          vec3 m=bloc(g,step(h-e*1.01,y));
          m=mix(m,vec3(.24,.26,.29)*(.7+.5*h21(floor(g*8.))),step(y,h-e*3.01));
          c=mix(m*1.5,vec3(.42,.68,1.05),.62-k*.27);
        }
      }
      return c*.62;`,dom:`float l=.42+.75*occ;
      if(abs(N.y)>.6){
        vec2 g=p/${_4.toFixed(1)},id=floor(g),q=abs(fract(g)-.5);
        float k=floor(mod(id.x+2.*id.y+.5,4.));
        vec3 c=k<.5?vec3(.025,.20,.78):k<1.5?vec3(.86,.52,.015):k<2.5?vec3(.05,.55,.07):vec3(.82,.12,.45);
        vec2 f=fract(g*4.)-.5;
        float r=length(f),w=fwidth(g.x)*4.+.01,bl=clamp(1.4-w*2.5,0.,1.);
        c*=1.+bl*((1.-smoothstep(.30,.30+w,r))*.16+(smoothstep(.36,.30,r)-smoothstep(.30,.24,r))*dot(f,vec2(-1.2,-1.6)));
        c*=1.-.6*smoothstep(.478,.492,max(q.x,q.y));
        c*=l*.40;
        return c+ciel(13,normalize(vec3(reflect(-V,N).x,abs(reflect(-V,N).y)+.06,reflect(-V,N).z)),t)*.16*pow(1.-max(dot(N,V),0.),4.);
      }
      vec2 g=p/1.2,id=floor(g),x=floor(g*8.);
      vec3 c=bloc(g,step(.55,h21(id+3.)));
      float mi=step(.86,h21(id+9.))*step(.62,h21(x+2.))*step(max(abs(fract(g.x)-.5),abs(fract(g.y)-.5)),.36);
      c=mix(c*l*.85,vec3(.10,1.1,1.)*(.7+.5*sin(t*2.+h21(id)*6.)),mi);
      return c*(1.-.35*step(.47,max(abs(fract(g.x)-.5),abs(fract(g.y)-.5))));`,zone:`dalles`,lampe:120,sol:`#a8c8a0`,debris:[`terre`,`#ffffff`],pas(e,t,n,r){t.n=2.45,t.coul=t.coul===void 0?e.rnd()*4|0:(t.coul+1+(e.rnd()*3|0))%4,r({y0:`dalles`,x:t.x,y:0,z:t.z,r:t.r,c:t.coul,tel:1.6,life:2.25,d:21})},prise:[`houssam-givre-21`,null,null,.35],voix({F:e,ch:t,plus:n}){return t(e(`highpass`,210),e(`peaking`,1900,6),e(`lowpass`,6200)),n(.07,.42,.15),n(.14,.3,.25),n(.21,.2,.4),{rate:1.04}},decor({g:e,r:t,M:n,mk:r,cer:i,col:a,liste:o,anime:s,gd:c,G:l,fusion:u}){let d=n(`#181a24`,.5,.35),f=n(`#ffffff`,0,.6),p=(e,t=.5)=>new H().setHSL((e%1+1)%1,1,t),m=w4(192,108,e=>{let t=(t,n,r,i,a)=>{e.fillStyle=t,e.fillRect(n,r,i,a)};t(`#5fb4ff`,0,0,192,108),t(`#fff3b0`,150,12,14,14);for(let[e,n,r]of[[18,18,34],[26,14,18],[92,26,30],[98,22,14]])t(`#ffffff`,e,n,r,5);for(let e=0;e<24;e++){let n=30+Math.round(4*Math.sin(e*.55)+3*Math.sin(e*1.3))*2;t(`#8a5a35`,e*8,108-n,8,n),t(`#5cc23a`,e*8,108-n,8,5);for(let r=0;r<5;r++)t(`#6b4527`,e*8+(e*5+r*3)%7,112-n+6+r*5,2,2)}for(let e of[30,118])t(`#6b4527`,e,52,5,26),t(`#2f8a2a`,e-11,34,27,14),t(`#3fa838`,e-6,28,17,8);for(let e=0;e<9;e++)t(e===2?`#ffffff`:`#3a3d48`,51+e*10,95,10,10),t([`#8dfff2`,`#8a5a2c`,`#e33322`,`#5cc23a`,`#8b8f99`,`#ffd21f`,`#ff5fc8`,`#6b4527`,`#2f8cff`][e],54+e*10,98,4,4);for(let e=0;e<8;e++)t(`#ff4a5a`,51+e*6,88,4,4)},1),h=new mi,g=new ec(new od(38,21.4),new ls({map:m,color:new H(1.25,1.25,1.25)}));g.position.set(0,18,.62),h.add(new ec(u([l.b(40,23.2,1.2,0,18,0),l.b(5,8,1.4,0,3,-.6),l.b(17,.8,8,0,0,0)]),d),g);let _=new mi,v=r(l.b(1.75,.9,1.75),new ls({color:`#ffffff`}),75,(e,t)=>e.position.set((t%15-7)*2.05,.8,((t/15|0)-2)*2.05));_.add(new ec(l.b(32,.9,11.6),d),v),_.position.set(0,3.4,9),_.rotation.x=.62,h.add(_);let y=new mi,b=[];y.add(new ec(l.b(9,25,16),d));for(let e=0;e<3;e++){let t=new mi,n=new ls({color:`#ffffff`}),r=new ec(u(Array.from({length:7},(e,t)=>l.b(.95,2.5,.12,0,1.75,0).rotateY(.5).rotateZ(t*6.283/7))),n);t.add(new ec(new ud(3.35,.24,10,40),n),r),t.position.set(0,8-e*7.8,8.15),y.add(t),b.push([r,n])}y.position.set(29,12.5,2),y.rotation.y=-.45,h.add(y),h.position.set(0,0,-45),e.add(h);let x=Array.from({length:22},(e,n)=>{let r=n/22*6.283+t()*.2;Math.abs(Math.atan2(Math.sin(r+1.571),Math.cos(r+1.571)))<.75&&(r+=1.9+t());let i=21+t()*19;return[Math.cos(r)*i,Math.sin(r)*i,1.5+t()*.9]}),S=(e,t)=>r(e,t,22,(e,t)=>{e.position.set(x[t][0],0,x[t][1]),e.scale.setScalar(x[t][2])});S(l.b(1,5,1,0,2.5,0),n(`#5a3a1c`,0,.9));let C=S(u([l.b(5,2,5,0,5,0),l.b(3,1,3,0,6.5,0),l.b(3,1,1,0,7.5,0),l.b(1,1,3,0,7.5,0)]),f);for(let e=0;e<22;e++)a(C,e,[`#2f8a2a`,`#3fa838`,`#58bd3c`,`#e58fc0`][t()*3.4|0]);let w=r(u([l.b(3.6,.8,3.6),...Array.from({length:9},(e,t)=>l.c(.36,.26,12).translate(t%3*1.15-1.15,.52,(t/3|0)*1.15-1.15))]),n(`#ffffff`,.05,.3),34,(e,t)=>{let n=t*.37+.6,r=19+t%3*1.5+t*.25;e.position.set(Math.cos(n)*r,2+t*.72,Math.sin(n)*r),e.rotation.y=-n}),T=o(w,34);for(let e=0;e<34;e++)a(w,e,y4[e%4][1]);let E=[`gPioche`,`gEpee`].map((e,n)=>{let a=r(c[e],c.mVoxel,7,(e,r)=>{i(e,r+n/2,7,17,36,8+t()*13),e.rotation.y=t()*6,e.scale.setScalar(.32+t()*.3)});return[a,o(a,7)]}),D=r(c.gTerre,c.mVoxel,26,(e,n)=>{i(e,n,26,24,56,9+t()*22),e.scale.setScalar(2+t()*3.6)}),ee=o(D,26);e.anim=e=>{for(let t=0;t<75;t++)v.setColorAt(t,p(t%15*.045+(t/15|0)*.05-e*.35));v.instanceColor.needsUpdate=!0,b.forEach(([t,n],r)=>{t.rotation.z=-e*9,n.color.copy(p(e*.16+r*.17,.55))}),s(w,T,(t,n,r)=>{t.position.y+=Math.sin(e*.9+r*.5)*.7});for(let[t,n]of E)s(t,n,(t,n)=>{t.position.y+=Math.sin(e*n.v+n.h)*.9,t.rotation.y+=e*1.3});s(D,ee,(t,n)=>{t.position.y+=Math.sin(e*.35*n.v+n.h)*1.6})}}},corps:{ep:.3,ha:.125,deploie:[.6,1.5,.2,.6,1.5,.2]},icones:{tnt:`<path d="M4 8h13v13H4zM4 12h13M4 17h13M6.5 13.5h2M7.5 13.5v2.2M12.5 13.5h2M13.5 13.5v2.2M10.5 8c0-3 2-4 5-4M18 2.5v3M16.5 4h4M19.5 6.5l1 1"/>`,annule:`<path d="M9 4 4 9l5 5M4 9h10a6 6 0 0 1 0 12H8"/>`,tir:`<path d="M8.5 3h7v7h-7zM2 13h6v7H2zM9 13h6v7H9zM16 13h6v7h-6zM10.5 5h3l-3 3h3"/>`},mort:{touche:`au clavier`,entree:`d'un coup d'Entrée`,tnt:`au Bloc de TNT`,annule:`d'un Ctrl + Z`,Tdalles:`dans la lave du serveur`},bot:{vtir:52,a2:(e,t)=>t.hp<t.max*.6},objets(){return{gPioche:C4(e3,n3),gEpee:C4(t3,n3),gTerre:C4([`h`,`t`,`t`,`t`],{h:`#5cc23a`,t:`#7a4f2d`},4).scale(.25,.25,.25).scale(4,1,1),mVoxel:new xd({vertexColors:!0,roughness:.6,emissive:`#ffffff`,emissiveIntensity:.04}),gTouche:T4(),mTouche:[`Z`,`Q`,`S`,`D`].map((e,t)=>E4(e,y4[t][1])),mEntree:E4(`↵`,`#52e64a`),mTnt:[w4(16,16,e=>{let t=(t,n,r,i,a)=>{e.fillStyle=t,e.fillRect(n,r,i,a)};t(`#d8331f`,0,0,16,16);for(let e=0;e<4;e++)t(`#a82213`,e*4+3,0,1,16);t(`#f4efe2`,0,5,16,6);for(let e of[1,11])t(`#16171f`,e,6,3,1),t(`#16171f`,e+1,6,1,4);t(`#16171f`,6,6,1,4),t(`#16171f`,9,6,1,4),t(`#16171f`,7,7,1,1),t(`#16171f`,8,8,1,1)},1),w4(16,16,e=>{e.fillStyle=`#d8331f`,e.fillRect(0,0,16,16),e.fillStyle=`#f4efe2`;for(let t=0;t<9;t++)e.fillRect(2+t%3*5,2+(t/3|0)*5,2,2)},1)]}},debris:(e,t)=>({terre:[t.gTerre,t.mVoxel],clavier:[t.gTouche,t.mTouche[0]],pixel:[new iu(1,1,1),e.lisse(1.1)]}),pas(e,t,n){let r=t.passe??=[];(t.mort||t.nvie!==t.d)&&(t.nvie=t.d,r.length=0,t.mort)||(t.passeT=(t.passeT||0)-n,t.passeT>0||(t.passeT=.1,r.push([t.x,t.y,t.z,t.hp]),r.length>30&&r.shift()))},actions:{tnt:{pose:Ty.avant,faire(e,t,n){let r=e.vise(t,n,22),i=Cy(r);return e.zone(t,{y0:`tnt`,x:r.x,y:i,z:r.z,r:3.5,tel:1.05,life:1.5,d:33,de:[n.x,n.y+1.3,n.z]}),{q:r}},image(e,{X:t,vx:n,vy:r,vz:i}){t.lueur(n,r,i,.7,`#ff5a3a`,.15),t.lance(`pixel`,n,r,i,6,3,{p:e=>({s:G(.04,.08),vie:.4,c:e%2?`#e33322`:`#f4efe2`})})},sonAvant(e,t,n){e.joue(`planche`,.7,n,.8),e.joue(`air`,.5,n,.8),e.souffle(.5,n,5200,7600,1.05,1.6,`bandpass`,.2),e.grain(.4,n,`crepite`,1,5200,{g:14})}},annule:{pose:Ty.large,faire(e,t,n){let r=t.passe?.[0]||[t.x,t.y,t.z,t.hp],i={x:n.x,y:n.y,z:n.z},a=(t.passe||[]).filter((e,t)=>t%3==0).map(e=>e.slice(0,3));if(e.auth){e.autour(n.x,n.y+.9,n.z,3.6,(r,i)=>{if(!e.ennemi(t,r))return;let a=Math.max(.4,W(r.x-n.x,r.z-n.z));e.blesse(r,19*(1-i*.1),t.id,`annule`)&&e.impulsion(r,(r.x-n.x)/a*9,5,(r.z-n.z)/a*9)});let i=Math.min(t.max,_y(r[3],t.hp,t.hp+S4));i>t.hp&&e.dit({k:`soin`,id:t.id,hp:Math.round(i*10)/10})}return t.own&&([t.x,t.y,t.z]=r,t.vx=t.vy=t.vz=0,t.ground=!1,t.vol=Math.min(100,t.vol+40)),t.inv=.25,t.passe=[],{de:i,vers:r,trace:a}},image(e,{X:t,vue:n,e:r,m:i}){let{de:a,vers:o,trace:s}=e;t.dome(a.x,a.y+.9,a.z,3.6,`#ff3fc4`,.35),t.onde(a.x,uy(a.x,a.z,a.y+.3)[0],a.z,4.2,`#4ff0e6`,.45),t.lance(`pixel`,a.x,a.y+.9,a.z,26,8,{etale:.5,haut:6,p:e=>({s:G(.06,.2),vie:G(.4,.8),g:3,wx:0,wy:0,wz:0,rx:0,ry:0,rz:0,c:[`#ff3fc4`,`#4ff0e6`,`#ffffff`][e%3]})}),t.flash(a.x,a.y+1,a.z,8,`#ff3fc4`,3,.3);for(let[e,n,i]of s.filter(e=>W(e[0]-o[0],e[2]-o[2])>1.6))t.lance(`pixel`,e,n+.9,i,4,.5,{etale:.35,haut:1,p:()=>({s:G(.05,.12),vie:G(.4,.9),g:-1,c:r})});t.colonne(o[0],o[1],o[2],.8,6,`#4ff0e6`,.6),t.onde(o[0],o[1],o[2],2.4,r,.45),i&&(n.ab=.9,n.yl=void 0)},sonAvant(e,t,n){for(let t=0;t<2;t++)e.joue(`clic`,1,n,1.2+t*.3,{dans:t*.07});e.souffle(.8,n,300,5200,.4,1.2,`bandpass`,.32),e.grain(.7,n,`cran`,.3,2400,{g:14}),e.corps(.6,n,60,420,.35,`sawtooth`,.7)}}},tirs:{touche:{v:52,d:7.6,r:.36,vie:.95,variantes:4,couleur:`#52e64a`,trait:[.5,2,.5],trainee:[[.35,1.5,.3],.07],forme:(e,t,n)=>[t.gTouche.clone().scale(.34,.34,.34),t.mTouche[n],30],tourne:(e,t,n)=>e.rotateZ(Math.sin(n*9+t.n)*.35),impact:(e,t)=>e.lance(`clavier`,t.x,t.y,t.z,2,3,{p:()=>({s:G(.08,.14),vie:.7})}),son:(e,t)=>e.joue(`clic`,.8,t,G(.7,1))},entree:{v:46,d:13.5,r:.48,vie:1.1,couleur:`#52e64a`,marque:[.32,0],trait:[.6,2.6,.6],trainee:[[.5,2.6,.45],.18],forme:()=>[T4(1.7).scale(.5,.5,.5),E4(`↵`,`#52e64a`),30],tourne:(e,t,n)=>e.rotateZ(Math.sin(n*6+t.n)*.2),apres:(e,t,n,r)=>e.impulsion(r,n.vx*.2,3.5,n.vz*.2),impact(e,t){e.lance(`clavier`,t.x,t.y,t.z,6,6,{p:()=>({s:G(.09,.2),vie:.9})}),e.anneau(t.x,t.y,t.z,1.3,`#52e64a`,.28,2.4),e.flash(t.x,t.y,t.z,4,`#52e64a`,1.6,.16)},son(e,t){e.joue(`planche`,.8,t,.8),e.joue(`clic`,1,t,.6)}}},zones:{tnt:{partout:1,frappe(e,t,n,r,i){if(W(r,n.y+.8-t.y)>t.r+.5)return;let a=Math.max(.4,r);i(n,1)&&e.impulsion(n,(n.x-t.x)/a*11,9,(n.z-t.z)/a*11)},danger:r2,alerte:(e,t,n)=>t&&n&&W(n.x-e.x,n.z-e.z)<e.r+1.5&&[`TNT ! Éloigne-toi`,.9],cree(e,t,n,r,i){s2(e,t,n,`#ff4a2a`,i,c2(n));let[a,o]=e.gd.mTnt,s=e=>new xd({map:e,roughness:.7,emissive:`#ffffff`,emissiveIntensity:0});t.mt=[s(a),s(o)];let[c,l]=t.mt;t.b=i(e.gd.cubeTnt??=new iu(1,1,1),[c,c,l,l,c,c],1.15,1.15,1.15),t.jete={dispose:()=>t.mt.forEach(e=>e.dispose())}},anime(e,t,n,{t:r,u:i,ap:a}){let o=Math.min(1,n.t/.34),[s,c,l]=n.de,u=1.15*(1+.22*Math.max(0,i-.75)*4)*(.35+.65*o);t.b.visible=a<=0,t.b.position.set((s-n.x)*(1-o),(c-n.y)*(1-o)+o*u*.5+Math.sin(o*3.14)*1.8,(l-n.z)*(1-o)),t.b.rotation.set((1-o)*7,0,(1-o)*4),t.b.scale.setScalar(u);let d=o===1&&Math.sin(i*i*42)>0?.9:0;for(let e of t.mt)e.emissiveIntensity=d;o===1&&a<=0&&e.add.met(n.x+G(-.1,.1),n.y+u+.1,n.z+G(-.1,.1),G(-2,2),G(2,5),G(-2,2),{k:1,r:.03,vie:.25,c:[2.8,1.8,.5]})},eclate(e,t,n,r){let{x:i,y:a,z:o}=t;e.flash(i,a+1,o,12,`#ffb45a`,5,.35),e.dome(i,a+.6,o,t.r*1.1,`#ff7a2a`,.4),e.onde(i,a,o,t.r*1.5,`#ffd08a`,.5),e.gerbe(i,a+.6,o,46,[1,.55,.15],15),e.fumee(i,a+.6,o,16,[.75,.74,.72],1.6,4,1.2,.5),e.lance(`terre`,i,a+.5,o,18,9,{haut:11,p:()=>({s:G(.16,.4),vie:G(.8,1.4),g:16,sol:a+.12})}),e.marque(i,a,o,0,1,0,1.7,0,0,r)},son(e,t){e.corps(1.3,t,120,22,.7),e.souffle(1.1,t,3600,80,.8,.5,`lowpass`),e.joue(`pierre`,1,t,.6),e.joue(`planche`,.8,t,.6)}},dalles:{frappe(e,t,n,r,i){x4(t,n)||n.y-uy(n.x,n.z,n.y)[0]>v4||i(n,1)&&e.impulsion(n,0,9,0)},danger(e,t,{S:n,L:r}){if(e.t>e.tel||!n.dansTer(t)||!(e[`r`+t.id]??=+(G()<.25+r.tech*.55)))return;let i=Math.floor((t.x-e.x)/_4),a=Math.floor((t.z-e.z)/_4);if(b4(i,a)===e.c)return e.t>e.tel*.4&&[0,0];let o=null,s=99;for(let n=i-2;n<=i+2;n++)for(let r=a-2;r<=a+2;r++){let i=e.x+(n+.5)*_4,a=e.z+(r+.5)*_4,c=W(i-t.x,a-t.z);if(b4(n,r)!==e.c||Math.abs(i)>Sv.x-.5||Math.abs(a)>Sv.z-.5)continue;let l=c+Math.max(0,uy(i,a,20)[0]-t.y-.4)*2;l<s&&(s=l,o=[i-t.x,a-t.z])}return o},alerte:(e,t)=>t&&[`Va sur une dalle ${y4[e.c][0]} !`,1.7],cree(e,t,n){let r=e.gd.dalle??=new od(1,1).rotateX(-Math.PI/2),i=e.gd.jetLave??=new iu(1,1,1).translate(0,.5,0),a=[],o=[],s=Math.ceil(n.r/_4);for(let e=-s;e<s;e++)for(let t=-s;t<s;t++){let r=(e+.5)*_4,i=(t+.5)*_4;if(!(W(r,i)>n.r+.6||Math.abs(r+n.x)>Sv.x+1||Math.abs(i+n.z)>Sv.z+1))for(let s of new Set([0,4,20].map(e=>uy(r+n.x,i+n.z,e)[0])))(b4(e,t)===n.c?a:o).push([r,s,i])}let c=new pi,l=(e,n,r,i,a,o)=>{let s=new Tc(e,n,r.length);return s.frustumCulled=!1,r.forEach(([e,t,n],r)=>{c.position.set(e,t+i,n),c.scale.set(a,o,a),c.updateMatrix(),s.setMatrixAt(r,c.matrix)}),t.add(s),s};t.bon=l(r,r3(e,y4[n.c][1],`vec2 q=abs(p)*2.;float m=max(q.x,q.y);k=a*(step(.86,m)*.95+step(m,.86)*(.12+.20*(.5+.5*sin(t*9.))+step(abs(m-(1.-fract(t*1.2))),.05)*.7));`),a,.17,_4*.98,1),t.lave=l(r,r3(e,`#ff4a08`,`vec2 b=floor(w.xz*3.2);float n=${i3};k=step(1.-u*u,n)*(.80+.15*sin(t*4.+n*30.))*a;`),o,.16,_4,1),t.phare=l(i,r3(e,y4[n.c][1],`k=a*(1.-smoothstep(.4,3.4,w.y))*(.05+.6*step(.47,min(abs(p.x),abs(p.y))));`,0),a.filter(e=>e[1]<.3),.1,_4*.94,3.4),t.jet=l(i,r3(e,`#ff5208`,`vec2 b=floor(vec2(w.x+w.z,w.y-t*9.)*2.6);float n=${i3};k=a*(.16+.44*step(.6,n));`,1),o,.05,_4*.96,v4),t.jet.visible=!1},anime(e,t,n,{t:r,u:i,ap:a,fin:o}){let s=a>0,c=(e,t,n=i)=>{let a=e.material.uniforms;a.t.value=r,a.u.value=n,a.a.value=t};c(t.bon,s?o:1),c(t.phare,s?o:.5+.5*i),c(t.lave,s?o:1),t.jet.visible=s,s&&c(t.jet,Math.min(1,o*2.2),Math.max(.01,Math.sin(Math.min(1,a*3.2)*1.571)*Math.min(1,o*2.5)))},eclate(e,t){for(let n=0;n<60*e.q.dens;n++){let r=G(6.283),i=Math.sqrt(G())*t.r,a=t.x+Math.cos(r)*i,o=t.z+Math.sin(r)*i;if(Math.abs(a)>Sv.x||Math.abs(o)>Sv.z||x4(t,{x:a,z:o}))continue;let s=uy(a,o,8)[0];e.add.met(a,s+.2,o,G(-1,1),G(7,15),G(-1,1),{k:1,r:.07,vie:G(.3,.6),c:[1.8,.5,.06],g:14}),n%5==0&&e.lance(`pixel`,a,s+.3,o,1,1,{haut:10,p:()=>({s:G(.12,.3),vie:G(.8,1.3),g:13,sol:s+.1,c:n%2?`#ff6a1e`:`#ffc02a`})})}e.flash(t.x,3,t.z,20,`#ff6a1e`,.9,.3),e.onde(t.x,uy(t.x,t.z,1)[0],t.z,t.r,`#ff6a1e`,.5)},son(e){e.souffle(1.1,null,160,1500,.9,.7,`bandpass`,.05),e.corps(1,null,90,26,.8,`sine`,.25),e.grain(.9,null,`crepite`,.8,2200,{g:14}),e.joue(`pierre`,.8,null,.5)}}}}},a3=Object.keys(K),o3=(e,t={})=>{let n=Object.assign(Object.create(null),t);for(let t of a3)for(let r in K[t][e]){if(r in n)throw Error(`${e}.${r} (${t}) existe déjà`);n[r]=K[t][e][r]}return n},s3=o3(`actions`,Ey),c3=o3(`tirs`),l3=o3(`zones`),u3=o3(`recus`),d3=o3(`evenements`),f3=o3(`coups`),p3=o3(`mort`,{choc:`au choc des territoires`}),m3=7.4,h3=6.4,g3=13.5,_3=1.5,v3=()=>({mx:0,mz:0,yaw:0,pitch:0,saut:!1,tir:!1,pl:!1,n1:0,n2:0,ne:0,nt:0,np:0,ng:0}),y3=class{constructor(e={}){Object.assign(this,{auth:!0,mode:`solo`,but:12,duree:360,t:0,etat:`jeu`,J:new Map,tirs:[],zones:[],murs:[],poles:[],bruits:[],ter:null,fx:[],ev:[],ralenti:{k:1,t:0},nid:1,moi:null,rnd:xy(Math.random()*1e9|0),piles:gy.map(e=>({x:e[0],y:e[1],z:e[2],t:0}))},e),this.mode===`cache`&&(this.piles=[],this.duree=170)}get prep(){return this.mode===`cache`&&this.t<20}ajoute(e,t,n,r={}){let i=K[t]||K[a3[0]],a={id:e,kind:K[t]?t:a3[0],nom:n,eq:0,bot:null,own:!0,x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,pitch:0,hp:i.hp,max:i.hp,vol:100,jauge:0,c1:0,c2:0,cf:0,ground:!0,sur:`pierre`,esq:0,inv:0,mort:0,k:0,d:0,serie:0,t1:9,volT:0,jet:!1,renv:0,stun:0,parf:0,coupT:9,an:``,anT:9,inp:v3(),pl:!1,gel:0,arm:0,bond:0,vu:{n1:0,n2:0,ne:0,nt:0,np:0,ng:0},...r};return a.role=a.eq,this.J.set(e,a),this.place(a),a}ennemi(e,t){return e!==t&&(this.mode===`solo`||e.eq!==t.eq)}vivants(){return[...this.J.values()].filter(e=>!e.mort)}place(e){let t=hy[0],n=-1e9;if(this.mode===`cache`&&e.eq)return this.pose(e,-2.4+this.rnd()*1.6,.1,-3.6+this.rnd()*1.6);for(let r of hy){let i=this.rnd()*5;for(let t of this.J.values())if(t!==e&&!t.mort){let n=W(t.x-r[0],t.z-r[2],(t.y-r[1])*.6);i+=Math.min(n,16)*(this.ennemi(e,t)?1:-.15)-(n<3?40:0)}i>n&&(n=i,t=r)}this.pose(e,t[0],t[1]+.1,t[2])}pose(e,t,n,r){Object.assign(e,{x:t,y:n,z:r,vx:0,vy:0,vz:0,hp:e.max,vol:100,mort:0,inv:2,c1:0,c2:0,stun:0,renv:0,gel:0,arm:0,bond:0,pl:!1,yaw:function(e,t,n){let r=Math.atan2(e,n),i=r,a=-1;for(let o=0;o<16;o++){let s=r+o*Math.PI/8,c=r=>{let i=py(e,t+1.4,n,-16*Math.sin(s+r),0,-16*Math.cos(s+r));return i?i.t*16:16},l=Math.min(c(0),c(.3)*1.3,c(-.3)*1.3)+5*Math.cos(s-r);l>a&&(a=l,i=s)}return Math.atan2(Math.sin(i),Math.cos(i))}(t,n,r)}),e.inp.yaw=e.yaw}fxp(e){this.fx.push(e),this.fx.length>400&&this.fx.shift()}dit(e){this.auth&&this.ev.push(e),this.recoit(e)}recoit(e){let t=this.J.get(e.id);if(e.k===`act`&&t)(this.auth||e.id!==this.moi||e.force)&&this.execute(t,e.a,e);else if(e.k===`hit`&&t)t.hp=e.hp,t.touche=.18,this.fxp({t:`hit`,id:e.id,de:e.de,d:e.d,src:e.s,x:t.x,y:t.y+1,z:t.z,fort:e.f});else if(e.k===`mort`&&t){t.mort=3,t.d++,t.mal=(t.mal||0)+1,t.bat=0,t.hp=0,t.serie=0,this.poles=this.poles.filter(e=>e.sur!==t.id);let n=this.J.get(e.de);n&&n!==t&&(n.k++,n.serie++,n.mal=Math.max(0,(n.mal||0)-2)),this.fxp({t:`mort`,id:e.id,de:e.de,src:e.s,x:t.x,y:t.y,z:t.z})}else if(e.k===`imp`&&t)t.own&&(e.set?(t.vx=e.x,t.vy=e.y,t.vz=e.z):(t.vx+=e.x,t.vy=Math.max(t.vy,0)*.4+e.y,t.vz+=e.z),t.libre=.35);else if(e.k===`nait`&&t)this.pose(t,e.x,e.y,e.z),this.fxp({t:`nait`,id:e.id,x:e.x,y:e.y,z:e.z});else if(e.k===`zone`)this.zones.push({...e.z,t:0}),this.fxp({t:`zone`,z:e.z});else if(e.k===`ter`&&t)this.ter={id:e.id,kind:t.kind,eq:t.eq,x:e.x,y:e.y,z:e.z,r:g3,t:0,len:9,pris:0,n:0,s:e.s,m:e.m},t.jauge=0,t.an=`ter`,t.anT=0,this.ralenti={k:.25,t:.55},this.fxp({t:`ter`,id:e.id,kind:t.kind,x:e.x,y:e.y,z:e.z});else if(e.k===`terfin`)this.ter&&(this.fxp({t:`terfin`,kind:this.ter.kind,choc:e.c,x:this.ter.x,y:this.ter.y,z:this.ter.z}),this.ter=null,this.zones=this.zones.filter(e=>!e.ter));else if(e.k===`ral`)this.ralenti={k:e.f,t:e.d};else if(e.k===`pile`)this.piles[e.i].t=14,t&&(t.hp=e.hp),this.fxp({t:`pile`,id:e.id,i:e.i});else if(e.k===`soin`&&t)t.hp=e.hp,this.fxp({t:`soin`,id:e.id,x:t.x,y:t.y,z:t.z});else if(e.k===`renvoi`)this.fxp({t:`renvoi`,id:e.id});else if(e.k===`gel`&&t)t.gel=Math.max(t.gel,e.t);else if(e.k===`bip`&&t)this.bruits.push({x:t.x,y:t.y,z:t.z,t:this.t,s:e.s}),this.fxp({t:`bip`,id:e.id,x:t.x,y:t.y,z:t.z,s:e.s});else if(e.k===`trouve`&&t){t.eq=1,t.tr=this.t,t.stun=1.3,t.c1=8,t.vx=t.vz=0;let n=this.J.get(e.de);n&&n.k++,this.fxp({t:`trouve`,id:e.id,de:e.de,x:t.x,y:t.y,z:t.z})}else u3[e.k]?u3[e.k](this,e):e.k===`fin`&&(this.etat=`fin`,this.gagnant=e.g,this.ralenti={k:.2,t:.9},this.fxp({t:`fin`,g:e.g}))}blesse(e,t,n,r,i={}){if(!this.auth||e.mort||e.inv>0||this.etat!==`jeu`||this.mode===`cache`)return!1;if(i.esquivable&&e.esq>0)return this.fxp({t:`evite`,id:e.id}),!1;let a=this.J.get(n);if(a&&!this.ennemi(a,e))return!1;let o=a?.bot;o&&!o.humain&&(t*=o.L.dgt,!e.bot||e.bot.humain)&&(t*=1-Math.min(o.L.doux,.1*(e.mal||0))),this.ter?.id===e.id&&(t*=.55),e.arm>0&&(t*=.3),t=Math.round(t*10)/10;let s=Math.max(0,e.hp-t);return this.dit({k:`hit`,id:e.id,de:n,d:t,hp:s,s:r,f:+!!i.fort}),a&&(a.jauge=this.ter?.id===a.id?0:Math.min(100,a.jauge+t*.34*(o&&!o.humain?o.L.jauge:1))),this.ter?.id!==e.id&&(e.jauge=Math.min(100,e.jauge+t*.2)),this.ter&&this.ter.id===e.id&&(this.ter.pris+=t,this.ter.pris>=60&&this.dit({k:`terfin`,c:1})),s<=0&&(this.dit({k:`mort`,id:e.id,de:n,s:r}),this.score(a)>=this.but&&this.dit({k:`fin`,g:this.mode===`equipes`?a.eq:a.id})),!0}score(e){return e?this.mode===`equipes`?[...this.J.values()].filter(t=>t.eq===e.eq).reduce((e,t)=>e+t.k,0):e.k:0}impulsion(e,t,n,r,i=0){if(!this.auth||e.mort)return;let a=W(t,n,r),o=a>24?24/a:1,s=e=>Math.round(e*o*100)/100;this.dit({k:`imp`,id:e.id,x:s(t),y:s(n),z:s(r),set:i})}autour(e,t,n,r,i,a){for(let o of this.vivants())if(o!==a){let a=W(o.x-e,o.y+xv(o)-t,o.z-n);a<r+.4&&i(o,a)}}veut(e){let t=e.inp,n=e.vu,r=K[e.kind],i=this.ter&&this.dansTer(e)&&this.lent(e),a=e.own?0:.2;e.yaw=t.yaw,e.pitch=t.pitch;let o=e=>t[e]!==n[e]&&(n[e]=t[e],!0),s=o(`ne`),c=o(`n1`),l=o(`n2`),u=o(`nt`),d=o(`np`),f=o(`ng`);if(!(e.mort||this.etat!==`jeu`||e.stun>0)){if(f&&e.anT>.6&&this.agit(e,`geste`,{g:this.rnd()*5|0}),this.mode===`cache`)return this.veutCache(e,s,c);s&&e.esq<=0&&(e.vol>=28||!e.own)&&this.agit(e,`esquive`),this.ouvre()||(c&&e.c1<=a&&(r.a1.joue?r.a1.joue(this,e):(e.c1=r.a1.cd,this.agit(e,r.a1.i)),e.t1=0),l&&e.c2<=a&&(r.a2.joue?r.a2.joue(this,e):(e.c2=r.a2.cd,this.agit(e,r.a2.i))),u&&this.auth&&e.jauge>=100&&this.territoire(e),d&&r.tir.rythme&&e.coupT<r.tir.rythme.max?(e.cf=r.tir.cad,e.coupT=0,this.agit(e,r.tir.rythme.parfait)):t.tir&&e.cf<=a*.3&&(e.cf=r.tir.cad*(i?i.cadence:1),e.coupT=0,this.agit(e,`tir`)))}}veutCache(e,t,n){e.eq&&this.prep||(t&&e.esq<=0&&(e.vol>=28||!e.own)&&this.agit(e,`esquive`),n&&e.c1<=(e.own?0:.2)&&(e.c1=e.eq?24:12,this.agit(e,e.eq?`sonar`:`leurre`)),e.eq&&e.inp.tir&&e.cf<=0&&(e.cf=.5,e.coupT=0,this.agit(e,`tape`)))}pasCache(e){if(!this.auth||this.etat!==`jeu`)return;let t=[...this.J.values()].filter(e=>!e.eq);if(!t.length)return this.dit({k:`fin`,g:1});if(!this.prep){this.bruits=this.bruits.filter(e=>this.t-e.t<9);for(let n of t)n.bipT=(n.bipT??14+this.rnd()*10)-e,n.bipT<=0&&(n.bipT=19+this.rnd()*9,this.dit({k:`bip`,id:n.id,s:0}))}}ouvre(){return this.ter&&this.ter.t<1.5*.6}agit(e,t,n={}){let r=e=>Math.round(e*1e3)/1e3,i={k:`act`,id:e.id,a:t,x:r(e.x),y:r(e.y),z:r(e.z),w:r(e.yaw),q:r(e.pitch),l:+!!e.pl,s:this.rnd()*1e6|0,...n};if(t===`esquive`){let t=e.inp,n=W(t.mx,t.mz),a=Math.cos(e.yaw),o=Math.sin(e.yaw),s=n>.1?t.mx/n:0,c=n>.1?t.mz/n:-1;i.dx=r(s*a+c*o),i.dz=r(-s*o+c*a)}this.auth?this.dit(i):this.execute(e,t,i)}vise(e,t,n){let[r,i,a]=by(t.w,t.q),o=[t.x,t.y+(t.l?.56:1.5),t.z],s=py(...o,r*n,i*n,a*n),c=(s?s.t:1)*n-.1;return{x:o[0]+r*c,y:o[1]+i*c,z:o[2]+a*c,r:s}}tire(e,t,n,r={}){let i=c3[t],[a,o,s]=by(n.w+(r.dw||0),n.q+(r.dq||0)),c=Math.cos(n.w),l=Math.sin(n.w),u=r.lat??.28,d=n.x+c*u+a*.5,f=n.l?.46:1.36,p=n.y+f+o*.5+(r.dy||0),m=n.z-l*u+s*.5,h=this.vise(e,n,40),g=h.x-d,_=h.y-p,v=h.z-m,y=W(g,_,v),b=!r.dw&&y>3?[g/y,_/y,v/y]:[a,o,s];py(n.x,n.y+f,n.z,d-n.x,p-n.y-f,m-n.z)&&(d=n.x,p=n.y+f,m=n.z);let x={n:this.nid++,type:t,id:e.id,x:d,y:p,z:m,vx:b[0]*i.v,vy:b[1]*i.v,vz:b[2]*i.v,vie:i.vie,d:i.d,r:i.r,vus:new Set,roul:r.roul||0,c:r.c,reb:i.reb||0};return this.tirs.push(x),x}zone(e,t){this.zones.push({id:e.id,t:0,...t}),this.fxp({t:`zone`,z:{id:e.id,...t}})}execute(e,t,n){e.own||(e.yaw=n.w,e.pitch=n.q),e.an=t,e.anT=0,t!==`esquive`&&(e.inv=Math.min(e.inv,.05));let r=xy(n.s),i=n=>this.fxp({t:`act`,a:t,id:e.id,x:e.x,y:e.y,z:e.z,...n});if(t===`esquive`)return e.esq=.26,e.ex=n.dx,e.ez=n.dz,e.own&&(e.vol=Math.max(0,e.vol-28)),i({dx:n.dx,dz:n.dz});if(t===`tir`){e.main=!e.main;let t=K[e.kind].tir;return t.lance?t.lance(this,e,n,r):this.tire(e,t.projectile,n,{lat:e.main?.3:-.3}),i({})}if(t===`geste`&&(e.geste=n.g),t===`geste`)return i({g:n.g});if(t===`tape`){if(this.auth){let[t,r,i]=by(n.w,n.q),a=null,o=3.1;for(let n of this.J.values())if(!n.eq){let s=n.x-e.x,c=n.y+xv(n)-e.y-bv(e),l=n.z-e.z,u=W(s,c,l);u<o&&(u<1.1||(s*t+c*r+l*i)/u>.6)&&my(e,n,1.3)&&(o=u,a=n)}a&&this.dit({k:`trouve`,id:a.id,de:e.id})}return i({})}if(t===`sonar`){if(this.auth)for(let t of this.J.values())!t.eq&&W(t.x-e.x,t.y-e.y,t.z-e.z)<11&&this.dit({k:`bip`,id:t.id,s:1});return i({r:11})}if(t===`leurre`){let t=this.vise(e,n,15);return this.bruits.push({x:t.x,y:t.y,z:t.z,t:this.t}),i({q:t})}let a=s3[t];a?.faire&&i(a.faire(this,e,n))}dansTer(e){let t=this.ter;return t&&t.t>1.5*.7&&W(e.x-t.x,e.z-t.z)<t.r}lent(e){let t=this.ter,n=t&&K[t.kind].ter.lent;if(!n)return!1;let r=this.J.get(t.id);return!!r&&this.ennemi(r,e)&&n}territoire(e){if(this.ter){if(this.ter.id===e.id)return;let t=this.J.get(this.ter.id);if(e.jauge=0,t)for(let n of[t,e]){let r=n===e?t:e,i=Math.max(1,W(n.x-r.x,n.z-r.z));this.blesse(n,12,r.id,`choc`),this.impulsion(n,(n.x-r.x)/i*14,6,(n.z-r.z)/i*14)}this.dit({k:`ral`,f:.2,d:.5}),this.dit({k:`terfin`,c:2})}else e.inv=Math.max(e.inv,.9),this.dit({k:`ter`,id:e.id,x:e.x,y:e.y,z:e.z,s:this.rnd()*1e6|0,...K[e.kind].ter.prepare?.(this,e)})}pasTer(e){let t=this.ter;if(!t||(t.t+=e,!this.auth))return;let n=this.J.get(t.id);if(!n||n.mort||t.t>1.5+t.len)return this.dit({k:`terfin`,c:0});if(t.t<1.5)return;let r=this.vivants().filter(e=>this.ennemi(n,e)&&this.dansTer(e));t.n-=e,t.n>0||K[t.kind].ter.pas(this,t,r,e=>this.dit({k:`zone`,z:{id:n.id,ter:1,...e}}))}pasZones(e){for(let t of this.zones){let n=t.t;t.t+=e;let r=this.J.get(t.id),i=t.tel||0,a=n<i&&t.t>=i;if(a&&this.fxp({t:`zonehit`,z:t}),!this.auth||!r)continue;let o=(e,n)=>this.blesse(e,t.d,t.id,(t.ter?`T`:``)+t.y0,{esquivable:1,fort:n}),s=l3[t.y0];if(s){if(s.pas)s.pas(this,t,r,e,o);else if(t.tick){if(t.t<i)continue;if(t.k=(t.k||0)-e,t.k<=0){t.k=t.tick;for(let e of this.vivants())this.ennemi(r,e)&&W(e.x-t.x,e.z-t.z)<t.r+.3&&s.dedans(this,t,e)&&(this.blesse(e,t.d,t.id,t.y0),s.tick?.(this,e))}}else if(a)for(let e of this.vivants())this.ennemi(r,e)&&(s.partout||this.dansTer(e))&&s.frappe(this,t,e,W(e.x-t.x,e.z-t.z),o)}}if(this.zones=this.zones.filter(e=>e.t<e.life),this.auth)for(let t of this.J.values())t.chute>0&&(t.chute-=e)<=0&&this.impulsion(t,0,-20,0,1)}aciel(e){return dy(e.x,e.z,e.y+1.5)>e.y+4||dy(e.x,e.z,e.y+1.5)>=Sv.h}bouge(e,t){let n=e.inp,r=K[e.kind],i=Math.cos(n.yaw),a=Math.sin(n.yaw),o=W(n.mx,n.mz),s=n.mx,c=n.mz;o>1&&(s/=o,c/=o);let l=this.etat!==`jeu`||e.stun>0||e.eq&&this.prep;l&&(s=c=0);let u=this.ter&&this.dansTer(e)&&this.lent(e),d=7*r.vit*(u?u.vitesse:1)*(this.ter?.id===e.id?1.12:1)*(e.pl?.66:1)*(e.gel>0?.62:1),f=(s*i+c*a)*d,p=(-s*a+c*i)*d,m=e.libre>0?.8:e.ground?14:6,h=1-Math.exp(-m*t);e.libre=Math.max(0,(e.libre||0)-t),e.vx+=(f-e.vx)*h,e.vz+=(p-e.vz)*h;let g=null;for(let t of wv){let n=t.x-e.x;n<1.7&&n>-1.3&&Math.abs(e.z-t.z)<t.w+.3&&e.y>t.bas-2&&e.y<t.haut+.4&&(n>-.1?f>1.6:f<-1.6)&&(!g||Math.abs(t.bas-e.y)<Math.abs(g.bas-e.y))&&(g=t)}e.pl=!!(n.pl||g||dy(e.x,e.z,e.y+.3)<e.y+1.75+.02);let _=e.pl?vv:gv,v=e.pl?yv:_v;if(e.esq>0&&(e.vx=e.ex*21,e.vz=e.ez*21,e.vy=Math.max(e.vy,0)*.5),e.jet=!1,n.saut&&!l?e.ground&&!e.sautOk?(e.vy=m3,e.ground=!1,e.jetT=.24,e.sautOk=!0,this.fxp({t:`saut`,id:e.id,x:e.x,y:e.y,z:e.z})):!e.ground&&(e.jetT=(e.jetT||0)-t)<=0&&e.vol>0&&e.esq<=0&&(e.jet=!0,e.vol=Math.max(0,e.vol-44*(u?u.vol:1)*t),e.vy+=(h3-e.vy)*(1-Math.exp(-7*t))):e.sautOk=!1,!e.jet&&e.esq<=0&&(e.vy-=19*t),g){let n=Math.abs(e.x-g.x-.15)<.8;(e.y<g.bas+.03||n&&e.vy<0)&&(e.vy=_y((g.bas+.04-e.y)*10,-5,6.5)),e.vy>0&&(e.ground=!1),e.vz+=((g.z-e.z)*7-e.vz)*Math.min(1,t*14)}e.vy=Math.max(e.vy,-26),e.volT=e.ground?e.volT+t:0,e.volT>.25&&(e.vol=Math.min(100,e.vol+46*t));for(let n of this.zones)l3[n.y0]?.bouge&&n.id!==e.id&&this.ennemi(this.J.get(n.id)||e,e)&&l3[n.y0].bouge(this,n,e,t);if(e.tirePar){let n=e.tirePar,r=n.x-e.x,i=n.y-e.y-.6,a=n.z-e.z,o=W(r,i,a);n.t-=t,o<1.7||n.t<=0?(e.tirePar=null,e.vy=Math.max(e.vy,3)):(e.vx=r/o*25,e.vy=i/o*25,e.vz=a/o*25)}e.x+=e.vx*t,e.z+=e.vz*t;let y=e.x,b=e.z,x=this.murs.filter(t=>{let n=this.J.get(t.id);return n&&this.ennemi(n,e)});if(fy(e,v,_,x)){let t=e.x-y,n=e.z-b,r=W(t,n);if(r>1e-5){let i=(e.vx*t+e.vz*n)/r;i<0&&(e.vx-=i*t/r,e.vz-=i*n/r)}}let[S,C]=uy(e.x,e.z,e.y,void 0,x),w=dy(e.x,e.z,e.y+_*.6),T=e.y+e.vy*t,E=e.ground;T<=S||E&&e.vy<=0&&e.y-S<b3?(!E&&e.vy<-5&&this.fxp({t:`atterrit`,id:e.id,x:e.x,y:S,z:e.z,f:-e.vy,m:C}),e.y=E&&S>e.y?Math.min(S,e.y+9*t):S,e.vy=Math.max(0,e.vy),e.vy===0&&(e.ground=!0,e.sur=C)):(e.y=T,e.ground=!1,e.y+_>w&&(e.y=Math.max(S,w-_),e.vy=Math.min(0,e.vy)))}pas(e){if(this.t+=e,this.auth&&this.etat===`jeu`&&this.t>this.duree){let e=[...this.J.values()].sort((e,t)=>this.score(t)-this.score(e));this.mode===`cache`?this.dit({k:`fin`,g:0}):this.dit({k:`fin`,g:this.mode===`equipes`?e[0].eq:e[0].id})}for(let t of this.J.values()){let n=K[t.kind],r=this.ter&&this.dansTer(t)&&this.lent(t),i=r?r.recharge:this.ter?.id===t.id?2:1;for(let n of[`c1`,`c2`,`cf`,`esq`,`inv`,`renv`,`stun`,`fend`,`touche`,`gel`])t[n]>0&&(t[n]-=e*(n===`c1`||n===`c2`?i:1));if(t.t1+=e,t.anT+=e,t.coupT+=e,n.pas?.(this,t,e),t.mort)t.mort-=e,this.auth&&t.mort<=0?(t.mort=0,this.etat===`jeu`?(this.place(t),this.dit({k:`nait`,id:t.id,x:t.x,y:t.y,z:t.z})):t.mort=1):t.mort<=0&&(t.mort=.01);else if(this.auth&&this.etat===`jeu`&&this.mode!==`cache`&&this.ter?.id!==t.id&&(t.jauge=Math.min(100,t.jauge+.95*(t.bot&&!t.bot.humain?t.bot.L.jauge:1)*e)),(t.own||this.auth)&&this.veut(t),t.own&&this.bouge(t,e),n.apres?.(this,t),this.auth&&t.hp<t.max)for(let e=0;e<this.piles.length;e++){let n=this.piles[e];n.t<=0&&W(n.x-t.x,n.z-t.z)<1.1&&Math.abs(n.y-t.y)<1.6&&this.dit({k:`pile`,id:t.id,i:e,hp:Math.min(t.max,t.hp+40)})}}for(let t of this.piles)t.t>0&&(t.t-=e);for(let t of this.murs)t.t+=e;this.murs=this.murs.filter(e=>e.t<e.life&&e.hp>0),this.mode===`cache`&&this.pasCache(e),this.pasTirs(e),this.pasTer(e),this.pasZones(e);for(let t of this.poles)t.t+=e;this.poles=this.poles.filter(e=>e.t<6)}pasTirs(e){for(let t of this.tirs){let n=c3[t.type],r=this.J.get(t.id);if(t.vie-=e,n.g&&(t.vy-=n.g*e),!r){t.vie=0;continue}if(n.explose&&t.vie<=0){n.explose(this,r,t);continue}if(n.guide){let i=null,a=.22;for(let e of this.vivants())if(this.ennemi(r,e)){let r=e.x-t.x,o=e.y+xv(e)-t.y,s=e.z-t.z,c=W(r,o,s),l=1-(r*t.vx+o*t.vy+s*t.vz)/c/n.v;c<16&&l<a*.3&&(a=l/.3,i=[r/c,o/c,s/c])}if(i){let r=n.guide*e;t.vx+=(i[0]*n.v-t.vx)*r,t.vy+=(i[1]*n.v-t.vy)*r,t.vz+=(i[2]*n.v-t.vz)*r}}let i=t.vx*e,a=t.vy*e,o=t.vz*e,s=this.murs.filter(e=>e.id!==t.id&&(this.mode!==`equipes`||e.eq!==r.eq)),c=py(t.x,t.y,t.z,i,a,o,s),l=c?c.t:1,u=null;for(let e of this.vivants()){if(!this.ennemi(r,e)||t.vus.has(e.id))continue;i*i+a*a+o*o;let s=_y(((e.x-t.x)*i+(e.z-t.z)*o)/(i*i+o*o+1e-9),0,1),d=t.x+i*s,f=t.y+a*s,p=t.z+o*s,m=(e.pl?.4:.5)+t.r*(this.auth?1:.8),h=_y(f,e.y+(e.pl?.1:.3),e.y+(e.pl?.7:1.6));if(s<=l+.05&&W(d-e.x,p-e.z)<m&&Math.abs(f-h)<t.r+.15){if(e.renv>0&&!n.tenace){this.auth&&this.dit({k:`renvoi`,id:e.id}),t.id=e.id,t.vx*=-1,t.vy*=-1,t.vz*=-1,t.vie=n.vie;let i=Math.max(1,W(r.x-t.x,r.y+1-t.y,r.z-t.z));t.vx=(r.x-t.x)/i*n.v,t.vy=(r.y+1-t.y)/i*n.v,t.vz=(r.z-t.z)/i*n.v,u=`renvoi`;break}if(u=e,l=Math.min(s,l),n.perce)t.vus.add(e.id),this.blesse(e,t.d,t.id,t.type,{fort:1}),this.impulsion(e,t.vx*.6,5,t.vz*.6),u=null,l=c?c.t:1;else break}}if(u!==`renvoi`){if(t.x+=i*l,t.y+=a*l,t.z+=o*l,u){t.vie=0;let e=t.type;n.explose?.(this,r,t,u),n.contact?.(this,r,t,u),n.frappe?n.frappe(this,r,t,u):this.blesse(u,t.d,t.id,e)&&(n.gel&&this.dit({k:`gel`,id:u.id,t:n.gel}),n.apres?.(this,r,t,u)),this.fxp({t:`impact`,type:e,id:t.id,sur:u.id,x:t.x,y:t.y,z:t.z,k:`metal`})}else if(c&&l===c.t&&c.t<=1){if(t.reb>0&&c.k!==`bouclier`){t.reb--;let e=t.vx*c.nx+t.vy*c.ny+t.vz*c.nz;t.vx=(t.vx-2*e*c.nx)*.86,t.vy=(t.vy-2*e*c.ny)*.86,t.vz=(t.vz-2*e*c.nz)*.86,t.x+=c.nx*.06,t.y+=c.ny*.06,t.z+=c.nz*.06,t.d*=1.18,this.fxp({t:`rebond`,x:t.x,y:t.y,z:t.z,k:c.k});continue}if(n.perce){t.vie>.12&&(t.vie=Math.min(t.vie,.12)),t.x-=i*.05;continue}if(t.vie=0,n.explose?.(this,r,t),c.k===`bouclier`){let e=s.find(e=>Math.abs((t.x-e.cx)*e.c-(t.z-e.cz)*e.s)<e.hx+.3&&Math.abs((t.x-e.cx)*e.s+(t.z-e.cz)*e.c)<.8);e&&(e.hp-=t.d)}n.contact?.(this,r,t,null),this.fxp({t:`impact`,type:t.type,id:t.id,x:t.x,y:t.y,z:t.z,nx:c.nx,ny:c.ny,nz:c.nz,k:c.k,roul:t.roul})}}}this.tirs=this.tirs.filter(e=>e.vie>0)}},b3=.45,x3=1.5,S3=null,C3=(e,t,n,r)=>{let i={x:e,y:t+.02,z:n};return fy(i,r?yv:_v,r?vv:gv),W(i.x-e,i.z-n)<.03};function w3(){if(S3)return S3;S3=[];let e=new Map,t=Math.floor(Sv.x/x3),n=Math.floor(Sv.z/x3);for(let r=-t;r<=t;r++)for(let t=-n;t<=n;t++){let n=r*x3,i=t*x3,a=new Set([0]),o=oy(n,i);o&&a.add(o);for(let e of ty)a.add(e.y1);let s=[];for(let e of a){if(Math.abs(uy(n,i,e,.252)[0]-e)>.02||e>Sv.h-3)continue;let t=dy(n,i,e+.1),r=t<e+1.75+.1||!C3(n,e,i);if(r&&(t<e+.78+.04||!C3(n,e,i,1)))continue;let a={i:S3.length,x:n,y:e,z:i,pl:r,v:[]};ey(a)&&(a.T=wv.findLast(t=>t.fond<e+.3)),S3.push(a),s.push(a)}e.set(r+`,`+t,s)}let r=(e,t,n)=>{let r=W(t.x-e.x,t.z-e.z),i=Math.ceil(r/.4),a=e.pl||t.pl;for(let r=1;r<i;r++)if(!C3(e.x+(t.x-e.x)*r/i,n,e.z+(t.z-e.z)*r/i,a))return!1;return!0},i=(e,t,n)=>dy(e.x,e.z,e.y+.1)>=t+(n?vv:gv)+.1;for(let a=-t;a<=t;a++)for(let t=-n;t<=n;t++)for(let n of e.get(a+`,`+t))for(let o=-1;o<=1;o++)for(let s=-1;s<=1;s++)if(o||s)for(let c of e.get(a+o+`,`+(t+s))||[]){let e=c.y-n.y,t=W(o,s)*x3,a=n.pl||c.pl;n.T===c.T&&(Math.abs(e)<.5?r(n,c,Math.max(n.y,c.y))&&n.v.push([c.i,t+ +!!a]):e>0?e<11&&i(n,c.y+.3,a)&&r(n,c,c.y+.3)&&n.v.push([c.i,t+e*1.3]):i(c,n.y,a)&&r(n,c,n.y+.1)&&n.v.push([c.i,t-e*.4]))}for(let e of wv){let t=S3.filter(t=>t.T===e&&r({x:e.x-.9,z:e.z},{x:t.x,z:t.z,pl:1},e.bas+.02)).sort((e,t)=>e.x-t.x)[0],n=S3.filter(t=>!t.pl&&t.x<e.x-.5&&t.x>e.x-2.6&&Math.abs(t.z-e.z)<.9&&t.y<e.bas+1).sort((e,t)=>t.x-e.x)[0];if(t&&n){n.v.push([t.i,3+e.bas]),t.v.push([n.i,3]);for(let n of S3)n.T===e&&n!==t&&Math.abs(n.z-t.z)<.1&&n.x-t.x<2&&n.y<t.y-1&&(n.v.push([t.i,4]),t.v.push([n.i,2]))}}return S3}var T3=e=>{let t=null,n=1e9;for(let r of w3()){let i=W(r.x-e.x,(r.y-e.y)*2.2,r.z-e.z)+(r.T&&!ey(e)||!r.T&&ey(e)?6:0);i<n&&(n=i,t=r)}return t};function E3(e,t){let n=w3(),r=new Float64Array(n.length).fill(1e9),i=new Int32Array(n.length).fill(-1),a=new Uint8Array(n.length),o=[e.i];for(r[e.i]=0;o.length;){let e=0,s=1e9;for(let i=0;i<o.length;i++){let a=n[o[i]],c=r[a.i]+W(a.x-t.x,a.y-t.y,a.z-t.z);c<s&&(s=c,e=i)}let c=o[e];if(o[e]=o[o.length-1],o.pop(),!a[c]){if(a[c]=1,c===t.i)break;for(let[e,t]of n[c].v)r[c]+t<r[e]&&(r[e]=r[c]+t,i[e]=c,o.push(e))}}if(i[t.i]<0)return[];let s=[];for(let e=t.i;e>=0;e=i[e])s.unshift(n[e]);return s}var e6=[{err:.18,rot:2.8,reac:.9,tech:.18,esq:.05,dgt:.55,doux:.4,jauge:.45,raf:[1,1.1],jet:1},{err:.11,rot:4,reac:.55,tech:.4,esq:.16,dgt:.75,doux:.3,jauge:.75,raf:[1.4,.7],jet:2},{err:.08,rot:5.4,reac:.38,tech:.65,esq:.32,dgt:.88,doux:.2,jauge:.9,raf:[2.2,.4],jet:2},{err:.03,rot:10,reac:.15,tech:1.1,esq:.8,dgt:1,doux:0,jauge:1,raf:null,jet:9}],t6=class{constructor(e=1){this.L=typeof e==`object`?e:e6[e]||e6[1],this.niv=typeof e==`object`?1:e*2/3,this.rt=Math.random()*2,this.t=Math.random()*.3,this.ch=[],this.ex=this.ey=0,this.cote=1,this.vuT=0,this.bloc=0,this.vis=new Map}va(e,t){this.ch=E3(T3(e),t.v?t:T3(t)).slice(1)}occupe(e,t,n){if(this.humain||n.bot&&!n.bot.humain)return!1;let r=0;for(let i of e.J.values())i!==t&&i.id<t.id&&!i.mort&&i.bot&&!i.bot.humain&&i.bot.cib===n&&i.bot.vu&&r++;return r>=this.L.jet}cache(e,t,n){let r=Math.random,i=t.inp,a=w3(),o=[...e.J.values()],s=(e,t,n)=>{let r=t.x-e.x,i=t.z-e.z,a=W(r,i)||1;return(-Math.sin(e.yaw)*r-Math.cos(e.yaw)*i)/a>n};if(this.vu=!1,this.pres=!1,i.tir=!1,!t.eq){this.cib=null;let c=null,l=13;for(let n of o)if(n.eq&&!e.prep){let e=W(n.x-t.x,n.y-t.y,n.z-t.z);e<l&&my(n,t)&&(e<7||s(n,t,.4))&&(l=e,c=n)}if(this.t<=0){this.t=.5+r()*.4,this.pause=(this.pause??45+r()*50)-.7;let n=t=>o.filter(t=>t.eq&&!e.prep).reduce((e,n)=>Math.min(e,W(n.x-t.x,n.y-t.y,n.z-t.z)),30),s=e=>o.some(n=>n!==t&&!n.eq&&n.bot?.pl===e);if(!this.pl||c&&(l<6.5||r()<.25)&&!this.ch.length||this.pause<=0&&!c&&n(t)>13){this.pause=45+r()*50;let e=null,i=-1;for(let t=0;t<40;t++){let t=a[r()*a.length|0];if(!t.v.length||s(t)||t===this.pl)continue;let o=r()*6+(t.T?7:t.pl?6:0)+(t.y>12?2:0)+(c?Math.min(20,n(t))*.8:0);o>i&&(i=o,e=t)}if(e){let n=E3(T3(t),e).slice(1);n.length&&(this.pl=e,this.ch=n)}}c&&t.c1<=0&&r()<.3&&(i.yaw+=1.5+r()*3,i.pitch=.2,i.n1++)}c&&l<5&&t.vol>40&&this.ch.length&&r()<n*1.5&&i.ne++;return}if(e.prep){this.ch=[],this.cib=null;return}let c=null,l=15;for(let e of o)if(!e.eq){let n=W(e.x-t.x,e.y-t.y,e.z-t.z),r=W(e.vx,e.vz)>2;n<l&&n<(Ev(e)?2.6+this.niv*.5:e.pl?5:9)+(r?3:0)&&(n<1.4||s(t,e,.5))&&my(t,e)&&(l=n,c=e)}if(c?(this.vuT2=(this.vuT2||0)+n,this.vuT2<(.5+Math.min(this.L.reac,.55-this.niv*.2))*(1+l/3)&&(c=null)):this.vuT2=0,this.cib=c,this.vu=!!c,c&&(this.der={x:c.x,y:c.y,z:c.z,t:e.t}),this.t<=0){if(this.t=.35+r()*.2,c)this.ex=this.ey=0,(t.ground||t.vol<5)&&this.va(t,c);else{this.der&&e.t-this.der.t<4&&(this.va(t,this.der),--this.der.t);let n=e.bruits.at(-1);if(n&&n!==this.ouï&&e.t-n.t<3&&(this.ouï=n,r()<.15+this.niv*.12&&this.va(t,{x:n.x+(r()-.5)*9,y:n.y,z:n.z+(r()-.5)*9})),!this.ch.length){let n=null,i=-1e9;for(let o=0;o<14;o++){let o=a[r()*a.length|0];if(!o.v.length)continue;let s=r()*10+(o.pl?1.5:0)+Math.min(40,e.t-(this.vis.get(o.i)??-40))*.3-W(o.x-t.x,o.y-t.y,o.z-t.z)*.25;s>i&&(i=s,n=o)}n&&(this.vis.set(n.i,e.t),this.va(t,n))}}}c&&l<2.8&&t.cf<=0&&(i.tir=!0),t.c1<=0&&r()<n*.25&&i.n1++,c&&l>4&&t.vol>50&&r()<n*this.L.esq&&i.ne++}pense(e,t,n){let r=t.inp,i=this.L,a=K[t.kind].bot,o=e.mode===`cache`;if(t.mort){this.ch=[],r.tir=r.saut=!1;return}this.t-=n;let s=Math.random;if(e.etat===`fin`){r.mx=r.mz=0,r.tir=r.saut=!1;return}if(o)this.cache(e,t,n);else if(this.t<=0){this.t=.3+s()*.25;let n=null,r=1e9;for(let i of e.vivants())if(e.ennemi(t,i)){let a=W(i.x-t.x,i.y-t.y,i.z-t.z)*(my(t,i)?.6:1)*(i===this.cib?.8:1)*(this.occupe(e,t,i)?2.4:1);a<r&&(r=a,n=i)}this.cib=n,this.vu=n&&my(t,n),this.ex=(s()-.5)*2*i.err,this.ey=(s()-.5)*1.4*i.err,s()<.35&&(this.cote*=-1);let o=n;if(t.hp<t.max*.5){let n=99;for(let r of e.piles)if(r.t<=0){let e=W(r.x-t.x,r.y-t.y,r.z-t.z);e<n&&(n=e,o=r)}}this.soin=o!==n;let c=a.approche||9;this.pres=!this.soin&&this.vu&&n&&!t.pl&&W(n.x-t.x,n.z-t.z)<c&&Math.abs(n.y-t.y)<3,o&&!this.pres&&t.ground&&this.va(t,o)}let c=this.cib,l=0,u=0;r.saut=!1;let d=null;for(let n of e.zones){if(n.id===t.id||!e.ennemi(e.J.get(n.id)||t,t))continue;let a=l3[n.y0]?.danger;a&&(d=a(n,t,{S:e,L:i,i:r,l:W(t.x-n.x,t.z-n.z)})||d)}let f=this.ch[0];if(r.pl=!!(f?.pl&&W(f.x-t.x,f.z-t.z)<2.2&&t.y<f.y+1.6||!f&&t.pl&&o||this.bas>0),this.bas=f?.pl?.5:(this.bas||0)-n,d)[l,u]=d;else if(this.pres&&c){let e=c.x-t.x,i=c.z-t.z,o=W(e,i)||1,d=a.colle?1:o<5?-.5:.2;l=e/o*d-i/o*this.cote*.8,u=i/o*d+e/o*this.cote*.8,t.ground&&s()<n*.5&&(r.saut=!0),!t.ground&&t.vol>40&&c.y>t.y-.5&&(r.saut=t.jet||s()<n*2)}else if(f){let e=f.T&&t.x<f.T.x-.1,i=e?f.T.bas:f.y,a=f.x-t.x,s=(e?f.T.z:f.z)-t.z,c=W(a,s),d=i>t.y+(e?.1:.45);l=a,u=s,d?(r.saut=!t.ground||!t.sautOk,t.vol<5&&!t.ground&&(this.ch=[]),e?l=f.T.x-1.1-t.x:i>t.y-.1&&c>.3&&!f.T&&(l*=.1,u*=.1)):!t.ground&&t.y<i+.5&&c>.5&&!t.pl&&(r.saut=t.vol>0),c<.55&&Math.abs(f.y-t.y)<.7&&(this.ch.shift(),this.bloc=0),this.bloc+=n,this.bloc>2.6&&(this.bloc=0,this.ch=[],r.saut=!0,o&&!t.eq&&(this.pl=null)),d&&t.ground&&t.vol<Math.min(90,(i-t.y)*9)&&(l=u=0,r.saut=!1)}else o&&this.vu&&c&&(l=c.x-t.x,u=c.z-t.z,c.y>t.y+1&&(r.saut=!t.ground||!t.sautOk));let p=r.yaw,m=0;if(c&&this.vu){let e=a.vtir||44,r=W(c.x-t.x,c.z-t.z),i=r/e,o=c.x+c.vx*i*.8-t.x,s=c.z+c.vz*i*.8-t.z;p=Math.atan2(-o,-s)+this.ex,m=Math.atan2(c.y+xv(c)+c.vy*i*.4-t.y-bv(t),r)+this.ey,this.vuT+=n}else this.vuT=0,W(l,u)>.1&&(p=Math.atan2(-l,-u));let h=p-r.yaw;h=Math.atan2(Math.sin(h),Math.cos(h));let g=i.rot*n;r.yaw+=Math.max(-g,Math.min(g,h)),r.pitch+=Math.max(-g,Math.min(g,m-r.pitch));let _=W(l,u);if(_>.05){let e=Math.min(1,_*2)/_,t=Math.cos(r.yaw),n=Math.sin(r.yaw);r.mx=(l*t-u*n)*e,r.mz=(l*n+u*t)*e}else r.mx=r.mz=0;if(o)return;(this.rt-=n)<(i.raf?-i.raf[1]:0)&&(this.rt=i.raf?i.raf[0]*(.7+s()*.6):1e9);let v=c?W(c.x-t.x,c.y-t.y,c.z-t.z):99,y=c&&this.vu&&this.vuT>i.reac&&Math.abs(h)<.22&&this.rt>0&&!this.occupe(e,t,c),b={pret:y,dist:v,L:i,dt:n};r.tir=!!(y&&v<(a.portee||30)),a.coup?.(t,r,b),y&&t.c1<=0&&s()<n*i.tech*2&&(a.a1?a.a1(v,t):v<20&&v>0)&&r.n1++,a.enchaine?.(t,r,b),y&&t.c2<=0&&s()<n*i.tech*1.5&&(a.a2?a.a2(v,t):v<5.2)&&r.n2++,t.jauge>=100&&c&&v<9&&(!e.ter||e.ter.id!==t.id)&&s()<n*(e.ter?.25:1.5)*i.tech&&r.nt++,y&&v<14&&t.vol>60&&s()<n*i.esq*.5&&r.ne++,!this.vu&&t.ground&&s()<n*.02&&r.ng++}},n6=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},r6=new Cp(-1,1,1,-1,0,1),i6=new class extends bo{constructor(){super(),this.setAttribute(`position`,new ao([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new ao([0,2,0,0,2,0],2))}},a6=class{constructor(e){this._mesh=new ec(i6,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,r6)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},o6={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},s6={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new H(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},c6=class e extends n6{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new B(256,256):new B(e.x,e.y),this.clearColor=new H(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new cr(i,a,{type:_,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new cr(i,a,{type:_,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new cr(i,a,{type:_,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=s6;this.highPassUniforms=gd.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new yd({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=gd.clone(o6.uniforms),this.blendMaterial=new yd({uniforms:this.copyUniforms,vertexShader:o6.vertexShader,fragmentShader:o6.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new H,this._oldClearAlpha=1,this._basic=new ls,this._fsQuad=new a6(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new yd({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new B(.5,.5)},direction:{value:new B(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new yd({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};function l6(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new bo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=u6(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=u6(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function u6(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?g:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new no(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}c6.BlurDirectionX=new B(1,0),c6.BlurDirectionY=new B(0,1),new Int32Array(new Float64Array(1).buffer);function d6(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function f6(e){let t=new Map,n=new Map,r=e.clone();return p6(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function p6(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)p6(e.children[r],t.children[r],n)}var m6=class extends Ef{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new x6(e)}),this.register(function(e){return new S6(e)}),this.register(function(e){return new C6(e)}),this.register(function(e){return new ab(e)}),this.register(function(e){return new ob(e)}),this.register(function(e){return new sb(e)}),this.register(function(e){return new T6(e)}),this.register(function(e){return new E6(e)}),this.register(function(e){return new eb(e)}),this.register(function(e){return new tb(e)}),this.register(function(e){return new b6(e)}),this.register(function(e){return new nb(e)}),this.register(function(e){return new w6(e)}),this.register(function(e){return new ib(e)}),this.register(function(e){return new rb(e)}),this.register(function(e){return new v6(e)}),this.register(function(e){return new cb(e,_6.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new cb(e,_6.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new lb(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Ep.extractUrlBase(e);a=Ep.resolveURL(t,this.path)}else a=Ep.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new np(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===ub){try{a[_6.KHR_BINARY_GLTF]=new pb(e)}catch(e){r&&r(e);return}i=JSON.parse(a[_6.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new u8(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case _6.KHR_MATERIALS_UNLIT:a[t]=new y6;break;case _6.KHR_DRACO_MESH_COMPRESSION:a[t]=new mb(i,this.dracoLoader);break;case _6.KHR_TEXTURE_TRANSFORM:a[t]=new hb;break;case _6.KHR_MESH_QUANTIZATION:a[t]=new gb;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function h6(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function g6(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var _6={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},v6=class{constructor(e){this.parser=e,this.name=_6.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new H(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],I);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new Tp(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new Sp(s),o.distance=c;break;case`spot`:o=new bp(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),i8(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},y6=class{constructor(){this.name=_6.KHR_MATERIALS_UNLIT}getMaterialType(){return ls}extendParams(e,t,n){let r=[];e.color=new H(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],I),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,ht))}return Promise.all(r)}},b6=class{constructor(e){this.parser=e,this.name=_6.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=g6(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},x6=class{constructor(e){this.parser=e,this.name=_6.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return g6(this.parser,e,this.name)===null?null:Sd}extendMaterialParams(e,t){let n=g6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new B(e,e)}return Promise.all(r)}},S6=class{constructor(e){this.parser=e,this.name=_6.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return g6(this.parser,e,this.name)===null?null:Sd}extendMaterialParams(e,t){let n=g6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},C6=class{constructor(e){this.parser=e,this.name=_6.KHR_MATERIALS_DISPERSION}getMaterialType(e){return g6(this.parser,e,this.name)===null?null:Sd}extendMaterialParams(e,t){let n=g6(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},w6=class{constructor(e){this.parser=e,this.name=_6.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return g6(this.parser,e,this.name)===null?null:Sd}extendMaterialParams(e,t){let n=g6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},T6=class{constructor(e){this.parser=e,this.name=_6.KHR_MATERIALS_SHEEN}getMaterialType(e){return g6(this.parser,e,this.name)===null?null:Sd}extendMaterialParams(e,t){let n=g6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new H(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],I)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,ht)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},E6=class{constructor(e){this.parser=e,this.name=_6.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return g6(this.parser,e,this.name)===null?null:Sd}extendMaterialParams(e,t){let n=g6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},eb=class{constructor(e){this.parser=e,this.name=_6.KHR_MATERIALS_VOLUME}getMaterialType(e){return g6(this.parser,e,this.name)===null?null:Sd}extendMaterialParams(e,t){let n=g6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new H().setRGB(i[0],i[1],i[2],I),Promise.all(r)}},tb=class{constructor(e){this.parser=e,this.name=_6.KHR_MATERIALS_IOR}getMaterialType(e){return g6(this.parser,e,this.name)===null?null:Sd}extendMaterialParams(e,t){let n=g6(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},nb=class{constructor(e){this.parser=e,this.name=_6.KHR_MATERIALS_SPECULAR}getMaterialType(e){return g6(this.parser,e,this.name)===null?null:Sd}extendMaterialParams(e,t){let n=g6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new H().setRGB(i[0],i[1],i[2],I),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,ht)),Promise.all(r)}},rb=class{constructor(e){this.parser=e,this.name=_6.EXT_MATERIALS_BUMP}getMaterialType(e){return g6(this.parser,e,this.name)===null?null:Sd}extendMaterialParams(e,t){let n=g6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},ib=class{constructor(e){this.parser=e,this.name=_6.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return g6(this.parser,e,this.name)===null?null:Sd}extendMaterialParams(e,t){let n=g6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},ab=class{constructor(e){this.parser=e,this.name=_6.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},ob=class{constructor(e){this.parser=e,this.name=_6.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},sb=class{constructor(e){this.parser=e,this.name=_6.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},cb=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},lb=class{constructor(e){this.name=_6.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==bb.TRIANGLES&&e.mode!==bb.TRIANGLE_STRIP&&e.mode!==bb.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new dr,n=new V,a=new hn,s=new V(1,1,1),c=new Tc(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new _c(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new bo,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new _c(t.array,t.itemSize,t.normalized))}pi.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},ub=`glTF`,db=12,fb={JSON:0x4e4f534a,BIN:5130562},pb=class{constructor(e){this.name=_6.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,db),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ub)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-db,i=new DataView(e,db),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===fb.JSON){let r=new Uint8Array(e,db+a,t);this.content=n.decode(r)}else if(r===fb.BIN){let n=db+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},mb=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=_6.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=Tb[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=Tb[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=xb[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,I,n)})})}},hb=class{constructor(){this.name=_6.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},gb=class{constructor(){this.name=_6.KHR_MESH_QUANTIZATION}},_b=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},vb=new hn,yb=class extends _b{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return vb.fromArray(i).normalize().toArray(i),i}},bb={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},xb={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Sb={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},Cb={33071:fu,33648:pu,10497:cs},wb={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Tb={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Eb={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},e8={CUBICSPLINE:void 0,LINEAR:lt,STEP:ct},t8={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function n8(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new xd({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function r8(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function i8(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function a8(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function o8(e){let t,n=e.extensions&&e.extensions[_6.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+s8(n.attributes):e.indices+`:`+s8(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+s8(e.targets[n]);return t}function s8(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function c8(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var l8=new dr,u8=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new h6,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new ap(this.options.manager):new nm(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new np(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return r8(i,a,r),i8(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_6.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Ep.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=wb[r.type],t=xb[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new no(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=wb[r.type],o=xb[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new xo(f,u/s),t.cache.add(n,c)),p=new wo(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new no(f,a,d);if(r.sparse!==void 0){let t=wb.SCALAR,n=xb[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new no(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=Sb[n.magFilter]||1006,t.minFilter=Sb[n.minFilter]||1008,t.wrapS=Cb[n.wrapS]||1e3,t.wrapT=Cb[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new ar(e);t.needsUpdate=!0,n(t)}),t.load(Ep.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),i8(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[_6.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[_6.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[_6.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new yl,rs.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new al,rs.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return xd}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[_6.KHR_MATERIALS_UNLIT]){let e=r[_6.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new H(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],I),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,ht)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||t8.OPAQUE;if(l===t8.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===t8.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==ls&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new B(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==ls&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==ls){let e=i.emissiveFactor;o.emissive=new H().setRGB(e[0],e[1],e[2],I)}return i.emissiveTexture!==void 0&&a!==ls&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,ht)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),i8(n,i),t.associations.set(n,{materials:e}),i.extensions&&r8(r,n,i),n})}createUniqueName(e){let t=gm.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[_6.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return d8(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=o8(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[_6.KHR_DRACO_MESH_COMPRESSION]?i(o):d8(new bo,o,t),o.mode===bb.TRIANGLE_STRIP?e=e.then(e=>d6(e,1)):o.mode===bb.TRIANGLE_FAN&&(e=e.then(e=>d6(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?n8(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===bb.TRIANGLES||u.mode===bb.TRIANGLE_STRIP||u.mode===bb.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new dc(l,f):new ec(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===bb.LINES)d=new _l(l,f);else if(u.mode===bb.LINE_STRIP)d=new pl(l,f);else if(u.mode===bb.LINE_LOOP)d=new vl(l,f);else if(u.mode===bb.POINTS)d=new wl(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&a8(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),i8(d,i),u.extensions&&r8(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&r8(r,c[0],i),c[0];let l=new mi;i.extensions&&r8(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new vp(mn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Cp(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),i8(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new dr;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new gc(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new xf(i,void 0,l);return i8(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,l8)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new V().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new fc:t.length>1?new mi:t.length===1?t[0]:new pi)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),i8(o,i),i.extensions&&r8(n,o,i),i.matrix!==void 0){let e=new dr;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new mi;n.name&&(i.name=r.createUniqueName(n.name)),i8(i,n),n.extensions&&r8(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(f6(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof rs||e instanceof ar)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(Eb[i.path]===Eb.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),Eb[i.path]){case Eb.weights:c=gf;break;case Eb.rotation:c=vf;break;case Eb.translation:case Eb.scale:c=bf;break;default:c=n.itemSize===1?gf:bf}let u=r.interpolation===void 0?lt:e8[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+Eb[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=c8(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof vf?yb:_b)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function d8(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=Tb[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return Sn.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Sn.workingColorSpace}" not supported.`),i8(e,t),function(e,t,n){let r=t.attributes,i=new ua;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new V(t[0],t[1],t[2]),new V(a[0],a[1],a[2])),e.normalized){let t=c8(xb[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new V,t=new V;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=c8(xb[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new lo;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var f8=Object.fromEntries(a3.map((e,t)=>[e,t+1])),p8={t:{value:0},lm:{value:null},amp:{value:new V(...Cv)},omb:{value:Array.from({length:6},()=>new or(0,-99,0,0))},lum:{value:Array.from({length:4},()=>new or(0,0,0,1))},lumC:{value:Array.from({length:4},()=>new V)},tk:{value:0},tc:{value:new V},tr:{value:0},tz:{value:13.5},ta:{value:0},eclat:{value:1},te:{value:0},tnuit:{value:0}},m8=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}
vec3 hsv(float h){return clamp(abs(mod(h*6.+vec3(0,4,2),6.)-3.)-1.,0.,1.);}
float tr_(float d,float w){float a=fwidth(d)+1e-4;return 1.-smoothstep(w,w+a*1.5,abs(d));}`,h8=e=>{let t=K[a3[e-1]]?.ter;return`${m8}
${t?.glsl||``}
vec3 ciel(int k,vec3 d,float t){${t?.ciel||`return vec3(0.);`}}
vec3 dom(int k,vec3 P,vec3 N,vec3 V,float t,float occ){
vec2 p=abs(N.y)>.6?P.xz:abs(N.x)>.6?P.zy:P.xy;float d=length(P.xz);
${t?.dom||`return vec3(0.);`}}`},g8=(e,t,n)=>{let r={};e.userData.pour=e=>r[e]??=new yd({...t,fragmentShader:`#define tk `+e+`
`+n(h8(e))}),e.material=e.userData.pour(0)},_8=`attribute vec2 uv1;varying vec2 vU,vL;varying vec3 vN,vP;uniform vec2 rep;void main(){vU=uv*rep;vL=uv1;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,v8=e=>`precision highp float;varying vec2 vU,vL;varying vec3 vN,vP;uniform sampler2D map,lm;uniform vec3 col,amp,tc;uniform float t,gloss,emi,tr,ta,tz,eclat,te,relief,opac;uniform int genre;uniform vec4 omb[6],lum[4];uniform vec3 lumC[4];
${e}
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
}`,y8={mur:{coque:1,gloss:.03},plafond:{coque:1,gloss:.16},papier:{map:`papier`,coque:1,gloss:.05,relief:.5},pvc:{gloss:.3},volet:{gloss:.1,coque:1},rideau:{map:`rideau`,coque:1},sol:{map:`sol`,gloss:.55},tapis:{map:`tapis`,relief:.9},petit:{map:`petit`,relief:1.2},couette:{map:`couette`,relief:1.2},uni:{map:`uni`,relief:1.6},oreiller:{map:`oreiller`,relief:.4},ardoise:{map:`ardoise`,gloss:.12,rep:1.2},blanc:{gloss:.22},noir:{gloss:.35},cuir:{map:`cuir`,rep:5,gloss:.32,relief:.5},maille:{map:`maille`,rep:12,gloss:.08,relief:.3},couture:{gloss:.1},dechire:{gloss:.02},or:{gloss:.7},creme:{gloss:.3},cadranvert:{gloss:.85},nuit:{gloss:.85},scotch:{gloss:.6},gemme:{gloss:1},lueur:{genre:3,emi:3.2},metal:{gloss:.6},alu:{gloss:.6},doudoune:{gloss:.16},sac:{gloss:.08},sombre:{gloss:.3},bleu:{gloss:.4},jaune:{gloss:.4},vert:{gloss:.2},eau:{gloss:.9,opac:.55},ecran:{genre:3,emi:1.5,map:`ecran`},touches:{genre:1,emi:.55},rgb:{genre:2,emi:3.4},ampoule:{genre:3,emi:9},coupe:{gloss:.15},thevert:{gloss:.25}};async function b8(e,t=()=>{}){let n=new ap,r=new mi;r.scale.setScalar(8);let i=async(r,i=!0)=>{let a=await n.loadAsync(`./a/`+r+`.webp`);return a.colorSpace=i?ht:``,a.flipY=!1,a.wrapS=a.wrapT=cs,a.anisotropy=e.aniso,t(),a},a=[...new Set(Object.values(y8).map(e=>e.map).filter(e=>e&&e!==`ecran`))],[o,c,...l]=await Promise.all([new m6().loadAsync(`./a/chambre.glb`),i(e.niv>1?`lumiere`:`lumiere-p`),...a.map(e=>i(e))]);c.generateMipmaps=!1,c.minFilter=s,c.wrapS=c.wrapT=fu,p8.lm.value=c;let u=Object.fromEntries(a.map((e,t)=>[e,l[t]])),d=document.createElement(`canvas`);d.width=768,d.height=432;let f=new eu(d);f.colorSpace=ht,f.flipY=!1,u.ecran=f;let p=[];o.scene.updateMatrixWorld(!0);for(let t of[...o.scene.children]){if(!t.isMesh)continue;let n=y8[t.name]||{},i={};n.coque&&(i.COQUE=1),n.map&&(i.MAP=1),n.relief&&e.niv>0&&(i.RELIEF=1),e.niv>1&&(i.BEAU=1);let a=n.map?[1,1,1]:t.userData.c||[.8,.8,.8];g8(t,{vertexShader:_8,defines:i,transparent:!!n.opac,side:2,uniforms:{...p8,map:{value:n.map?u[n.map]:null},rep:{value:new B(n.rep||1,n.rep||1)},col:{value:new V(...a)},gloss:{value:n.gloss||0},emi:{value:n.emi||0},relief:{value:n.relief||0},genre:{value:n.genre||0},opac:{value:n.opac||1}}},v8),p.push(t.material),t.matrixAutoUpdate=!1,t.updateMatrix(),r.add(t)}let m=new mi;m.visible=!1;let h=new ec(new cd(150,32,20));g8(h,{side:1,depthWrite:!1,uniforms:p8,vertexShader:`varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`},e=>`precision highp float;varying vec3 vD;uniform float t;${e}
void main(){gl_FragColor=vec4(ciel(tk,normalize(vD),t),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`),h.renderOrder=-5;let g=new ec(new sd(.1,140,64,6).rotateX(-Math.PI/2));return g8(g,{uniforms:p8,vertexShader:`varying vec3 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`},e=>`precision highp float;varying vec3 vP;uniform float t;uniform vec3 tc;${e}
void main(){if(abs(vP.x)<${(Sv.x-.02).toFixed(2)}&&abs(vP.z)<${(Sv.z-.02).toFixed(2)})discard;vec3 V=normalize(cameraPosition-vP);vec3 c=dom(tk,vP-vec3(tc.x,0,tc.z),vec3(0,1,0),V,t,.8);vec3 q=normalize(vP-cameraPosition);q.y=.01;c=mix(c,ciel(tk,normalize(q),t),smoothstep(30.,120.,distance(vP,cameraPosition)));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`),g.position.y=-.05,m.add(h,g),{G:r,lointain:m,mats:p,pour:e=>{for(let t of[...r.children,...m.children])t.userData.pour&&(t.material=t.userData.pour(e))},ecran:{cv:d,g:d.getContext(`2d`),te:f},ampoule:r.children.find(e=>e.name===`ampoule`)}}var x8=[`bassin`,`torse`,`tete`,`brasD`,`avantD`,`brasG`,`avantG`,`cuisseD`,`jambeD`,`piedD`,`cuisseG`,`jambeG`,`piedG`],S8={torse:`bassin`,tete:`torse`,brasD:`torse`,brasG:`torse`,avantD:`brasD`,avantG:`brasG`,cuisseD:`bassin`,cuisseG:`bassin`,jambeD:`cuisseD`,jambeG:`cuisseG`,piedD:`jambeD`,piedG:`jambeG`},C8={base:[.55,.38,0],accent:[.85,.3,0],sombre:[.35,.62,0],metal:[1,.24,0],lumiere:[0,.4,1],glace:[.12,.07,.16],bleu:[.3,.3,.5],rouge:[.3,.3,.5]},w8=null;async function T8(){let e=await new m6().loadAsync(`./a/robots.glb`);w8={},e.scene.updateMatrixWorld(!0),e.scene.traverse(e=>{if(!e.isMesh)return;let[t,n,r]=e.name.split(`-`);((w8[t]??={})[n]??=[]).push([r.replace(/_\d+$/,``),e.geometry])})}var E8=wv[0],ex=wv.at(-1),tx=ty.filter(e=>e.y0>1&&e.y0<1.5).sort((e,t)=>t.hx*t.hz-e.hx*e.hz)[0],nx=e=>e.toFixed(2),rx=(()=>{let e;return()=>e||(e=new xd({vertexColors:!0,metalness:1,roughness:1,envMapIntensity:1.15}),e.onBeforeCompile=e=>{e.vertexShader=`attribute vec3 aM;varying vec3 vM;varying vec3 vO;varying vec3 vQ;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vM=aM;vO=position;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vQ=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=`varying vec3 vM;varying vec3 vO;varying vec3 vQ;
float hh(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`float us=hh(floor(vO*90.))*.10+hh(floor(vO*vec3(24.,3.,24.)*5.))*.10;float roughnessFactor=clamp(vM.y+us-.06,.08,1.);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=vM.x;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance+=vColor.rgb*vM.z*2.6;diffuseColor.rgb*=mix(1.-us*.5,.15,step(.9,vM.z));`).replace(`#include <opaque_fragment>`,`{float so=.62*smoothstep(${nx(E8.x+.1)},${nx(E8.x+.7)},vQ.x)*step(abs(vQ.z-(${nx(E8.z)})),1.72)*step(vQ.y,${nx(ex.haut+.4)});${tx?`so=max(so,.55*step(vQ.y,${nx(tx.y0)})*smoothstep(0.,.8,min(${nx(tx.hx)}-abs(vQ.x-(${nx(tx.cx)})),${nx(tx.hz)}-abs(vQ.z-(${nx(tx.cz)})))));`:``}outgoingLight=mix(outgoingLight,totalEmissiveRadiance,so);}
#include <opaque_fragment>`)},e)})(),ix={},ax=e=>({bassin:[0,.84,0],torse:[0,.07,0],tete:[0,.53,0],brasD:[K[e].corps.ep,.42,0],brasG:[-K[e].corps.ep,.42,0],avantD:[0,-.28,0],avantG:[0,-.28,0],cuisseD:[K[e].corps.ha,-.02,0],cuisseG:[-K[e].corps.ha,-.02,0],jambeD:[0,-.4,0],jambeG:[0,-.4,0],piedD:[0,-.36,0],piedG:[0,-.36,0]});function ox(e){let t=ax(e),n={};for(let e of x8){let r=S8[e]?n[S8[e]]:[0,0,0];n[e]=[r[0]+t[e][0],r[1]+t[e][1],r[2]+t[e][2]]}return n}var sx=(e,t,n,r,i=210,a=19)=>{let o=e[t]??=[n,0],s=Math.min(r,.033);return o[1]+=((n-o[0])*i-o[1]*a)*s,o[0]+=o[1]*s,o[0]},cx=class{constructor(e,t=!1){this.kind=e;let n=t?[`brasD`,`avantD`,`brasG`,`avantG`]:x8,r=ax(e);this.B={},this.R=r,this.g=new mi;let i=n.map(e=>{let n=new fc;return n.name=e,n.position.set(...r[e]),t&&e.startsWith(`bras`)&&n.position.set(0,0,0),this.B[e]=n,n});for(let e of n)(this.B[S8[e]]||this.g).add(this.B[e]);if(t)for(let t of[`brasD`,`brasG`]){let n=ox(e)[t];this.B[t].position.set(...n)}this.g.updateMatrixWorld(!0),this.m=new dc(function(e,t){let n=e+t.length;if(ix[n])return ix[n];let r=[],i=[],a=[],o=[],s=[],c=[],l=new H,u=K[e].c,d=ox(e);for(let n of t)for(let[f,p]of w8[e][n]||[]){let e=p.index?p.toNonIndexed():p,m=e.attributes.position,h=e.attributes.normal;l.set(u[f]||`#888`);let g=C8[f]||C8.base,_=d[n];for(let e=0;e<m.count;e++)r.push(m.getX(e)+_[0],m.getY(e)+_[1],m.getZ(e)+_[2]),i.push(h.getX(e),h.getY(e),h.getZ(e)),a.push(l.r,l.g,l.b),o.push(...g),s.push(t.indexOf(n),0,0,0),c.push(1,0,0,0)}let f=new bo,p=(e,t,n)=>f.setAttribute(e,new ao(t,n));return p(`position`,r,3),p(`normal`,i,3),p(`color`,a,3),p(`aM`,o,3),f.setAttribute(`skinIndex`,new ro(s,4)),p(`skinWeight`,c,4),ix[n]=f}(e,n),rx()),this.m.frustumCulled=!1,this.sk=new gc(i),this.g.add(this.m),this.m.bind(this.sk,new dr),this.g.scale.setScalar(K[e].taille),this.ph=0,this.pen=0,this.rec=0,this.cour=0,this.t=Math.random()*9,this.air=0,this.main=0,this.rep=0,this.ec=0,this.calme=0,this.manie=0}brise(e,t,n){this.casse=x8.map(r=>{let i=this.B[r];return{b:i,p:i.getWorldPosition(new V).sub(this.g.position),q:i.getWorldQuaternion(new hn),v:new V((Math.random()-.5)*7+e*.4,Math.random()*6+2+t*.2,(Math.random()-.5)*7+n*.4),w:new V(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),s:4+Math.random()*10,r:.05}}),this.g.rotation.set(0,0,0),this.g.scale.setScalar(1);for(let e of this.casse)this.g.attach(e.b)}repare(){if(this.casse){this.casse=null;for(let e of x8){let t=this.B[e];(this.B[S8[e]]||this.g).add(t),t.position.set(...this.R[e]),t.quaternion.identity(),t.scale.setScalar(1)}this.g.scale.setScalar(K[this.kind].taille)}}anime(e,t,n=0){let r=this.B,i=Math.sin,a=Math.cos;if(this.t+=t,this.casse){let r=new hn;for(let i of this.casse){i.v.y-=16*t,i.p.addScaledVector(i.v,t);let a=n-this.g.position.y+.1;i.p.y<a&&(i.p.y=a,i.v.y*=-.35,i.v.x*=.7,i.v.z*=.7,i.s*=.6),r.setFromAxisAngle(i.w,i.s*t),i.q.premultiply(r),i.b.position.copy(i.p),i.b.quaternion.copy(i.q),i.b.scale.setScalar(Math.min(1,Math.max(.001,e.mort*1.4)))}return}let o=a(e.yaw),s=i(e.yaw),c=-(e.vx*s+e.vz*o),l=e.vx*o-e.vz*s,u=Math.hypot(c,l),d=(e,n,r)=>e+(n-e)*(1-Math.exp(-r*t));this.cour=d(this.cour,e.ground?Math.min(1,u/6):0,12),this.air=d(this.air,+!e.ground,10),this.ph+=u*t*(e.pl?3:2.05),this.rep=d(this.rep,+!!e.pl,14),e.ground&&this.vyA<-3&&(this.ec=Math.min(1,-this.vyA*.07)),this.vyA=e.ground?0:e.vy,this.ec=Math.max(0,this.ec-t*3.6),this.calme=u<.4&&e.ground&&!e.pl&&e.anT>1?this.calme+t:0,this.calme>2.4&&this.calme-t<=2.4&&(this.manie=Math.random()*5|0),this.calme>5.4&&(this.calme=0),this.pen=d(this.pen,Math.max(-1,Math.min(1,c/9)),8),this.lat=d(this.lat||0,Math.max(-1,Math.min(1,l/9)),8);let f=t>0?Math.max(-1,Math.min(1,(c-(this.avA??c))/t/55)):0;this.avA=c,this.acc=d(this.acc||0,f,9),this.tour=d(this.tour||0,u>.8?-Math.max(-.95,Math.min(.95,Math.atan2(l,Math.abs(c)+.01)))*(c<-.5?-1:1):0,9);let p=e.an===`ter`&&e.anT<1.7?e.anT:-1,m=p>=0?Math.min(1,p*7)*Math.max(0,Math.min(1,(.62-p)*7)):0,h=p>=0?Math.max(0,Math.min(1,(p-.5)*6))*Math.min(1,(1.7-p)*4):0,g=this.X??={},_=this.cour,v=Math.max(this.air,h*.8),y=this.ph,b=c<-.5?-1:1,x=e.anT<.5?e.an:``,S=Math.max(0,1-e.anT/.28),C=i(this.t*2)*.012;r.bassin.position.y=.84+Math.abs(a(y))*.055*_-.05*_+C*(1-_),r.bassin.rotation.set(-.16*this.pen*(_+v),0,-.12*this.lat),e.jet&&(r.bassin.rotation.x-=.12),r.bassin.rotation.x-=this.acc*.2,r.bassin.rotation.y=this.tour*_,r.bassin.position.x=i(y)*.022*_,r.bassin.position.y+=h*(.42+i(this.t*5)*.03)-m*.2;let w=this.rep,T=this.ec*this.ec*.3,E=Math.max(0,Math.min(1,(this.calme-2.4)*3,(5.4-this.calme)*3)),D=this.manie,ee=this.t;r.bassin.position.y=r.bassin.position.y*(1-w)+.34*w-T,r.bassin.rotation.x-=.55*w+T*.8;let O=e.an===`esquive`&&e.anT<.4&&!e.pl?e.anT/.4:0,k=e.finA||0;if(O){let t=(1-(1-O)**2)*6.283,n=(e.ex||0)*o-(e.ez||0)*s,a=-((e.ex||0)*s+(e.ez||0)*o);r.bassin.rotation.x-=t*a,r.bassin.rotation.z-=t*n,r.bassin.position.y-=.18*i(O*3.14)}let A=sx(g,`enc`,Math.max(0,e.touche||0)*7,t,320,17);k>0&&(r.bassin.position.y+=Math.abs(i(ee*6))*.16);let te=K[e.kind].corps,j=s3[x],M=x===`tir`||!!j?.tir,ne=M?S*(te.elan||.1)*(e.main===!1?-1:1):0;r.torse.rotation.set(sx(g,`tx`,-.1*_*b-this.acc*.16-e.pitch*-.35*(1-w*.5)-.25*w+A*.35-(k<0?.5:0)-m*.5+h*.22,t),i(y)*.14*_-this.tour*_*.85+sx(g,`ty`,(D===1?i(ee*1.6)*.5*E:0)+ne,t,420,24)+A*.25*(e.main?1:-1),sx(g,`tz`,(D===2?i(ee*2.4)*.16*E:0)+this.lat*.1,t)),r.tete.rotation.set(sx(g,`hx`,e.pitch*.55+.1*_+this.acc*.22+.75*w-A*.4-(k<0?.5:0)-m*.5+h*.35+i(ee*1.3)*.02*(1-_),t,170,15),-i(y)*.1*_+(D===0?i(ee*1.9)*.85*E:0),sx(g,`hz`,(D===3?i(ee*2.2)*.3*E:0)-this.lat*.14,t,170,15));for(let[t,n,o]of[[`D`,1,0],[`G`,-1,Math.PI]]){let s=y+o,c=i(s)*.85*_*b,l=Math.max(w,i(O*3.14)),u=T*2.6;r[`cuisse`+t].rotation.set((c+.12*_+v*(t===`D`?.55:.15)+(e.jet?-.1:0))*(1-l*.65)+1.75*l+u,0,n*(.05+.22*w)),r[`jambe`+t].rotation.x=-((Math.max(0,a(s)*b)*1.15*_+.12*_+v*(t===`D`?.95:.5)+.04)*(1-l*.8)+2.35*l+u*1.9),r[`pied`+t].rotation.x=v*-.5+Math.max(0,-i(s))*.25*_;let f=r[`bras`+t],x=r[`avant`+t],C=t===`D`?e.main!==!1:e.main===!1,A=-i(s)*.7*_*b,ne=n*(.14+.25*v),re=.45+.5*_+.3*v;if(!te.garde||te.garde(e,n)){let[t,r]=te.repos||[.8,.62];A=A*.25+t+e.pitch*.7,re=r,ne=n*.1}if(M||j?.pose){let t={x:A,a:re,z:ne};M?te.tir?te.tir(t,S,C,n):(C||te.deux)&&(t.x+=S*.22,t.a+=S*.5):j.pose.corps(t,e,n),A=t.x,re=t.a,ne=t.z}if(p>=0){let e=te.deploie,r=t===`D`?0:3,o=te.trace&&t===`D`?1:0;A+=(1.05-A)*m,re+=(1.95-re)*m,ne+=(-n*.42-ne)*m,A+=(e[r]+i(p*11)*.3*o-A)*h,re+=(e[r+1]-re)*h,ne+=(n*(e[r+2]+a(p*11)*.3*o)-ne)*h}if(E>0&&(D===0&&t===`G`&&(A+=(1.35-A)*E,re+=(1.5-re)*E),D===2&&(ne+=n*.35*E,re+=i(ee*5+n)*.25*E),D===4&&(A+=(.95-A)*E,re+=(1.55+i(ee*7)*.12-re)*E,ne-=n*.45*E)),e.an===`geste`&&e.anT<1.7){let r=Math.min(1,e.anT*6,(1.7-e.anT)*5),a=e.geste||0,o=(e,t,n)=>{A+=(e-A)*r,re+=(t-re)*r,ne+=(n-ne)*r};a===0?t===`D`&&o(2.6,.35,.35+i(ee*13)*.4):a===1?o(1.5,1.9+i(ee*6)*.15,n*1.25):a===2?t===`D`?o(1.55+e.pitch,.05+Math.max(0,i(ee*9))*.2,0):o(.2,1.7,-.5):a===3?o(.35,1.2,n*(.75+i(ee*8)*.1)):o(2.7+i(ee*12+n)*.3,.3,n*.3)}k&&(A=k>0?2.75+i(ee*9+n)*.2:-.15,re=k>0?.35:.1,ne=n*(k>0?.3:.05)),l>0&&(A+=(.7+e.pitch*.4-A)*l*.8,re+=(1.5-re)*l*.8);let ie=M||j?.vif?60:O?40:17,N=g[`b`+t]??=[A,re,ne];N[0]=d(N[0],A,ie),N[1]=d(N[1],re,ie*.85),N[2]=d(N[2],ne,ie),f.rotation.set(N[0],0,N[2]),x.rotation.set(N[1],0,0)}te.apres?.(r),this.g.position.set(e.x,e.y,e.z),this.g.rotation.y=e.yaw+(e.an===`geste`&&e.geste===3&&e.anT<1.2?(1-(1-e.anT/1.2)**2)*6.283:0),this.g.scale.setScalar(K[this.kind].taille*(1-.3*w))}},lx={w:innerWidth,h:innerHeight,pivot:!1,portrait:!1},ux=e=>lx.pivot?[e.clientY,innerWidth-e.clientX]:[e.clientX,e.clientY];async function dx(e){try{e===`auto`?screen.orientation?.unlock?.():await screen.orientation?.lock?.(e===`portrait`?`portrait`:`landscape`)}catch{}}var fx=e=>{let t=new H(e);return[t.r,t.g,t.b]},px=(e,t)=>e+Math.random()*(t-e),mx={signe:[`#f4f6ea`,[0,.5,.42]],verre:[`#9fe8d0`,[.1,.06,.14]],liquide:[`#b9f73e`,[0,.2,.8]],blanc:[`#eef3e6`,[.05,.5,.1]],fil:[`#5fd0ff`,[.3,.3,.6]],noyau:[`#ff8a3c`,[.1,.3,.5]],metal:[`#aeb6c6`,[1,.25,0]],peinture:[`#1d3fd6`,[.55,.2,.03]],accent:[`#ff6a1a`,[.4,.3,.18]],sombre:[`#14151f`,[.4,.35,0]],lueur:[`#38e1ff`,[0,.3,1]],coque:[`#e9ecf4`,[.1,.35,.02]],rouge:[`#ff3d6e`,[0,.3,.6]],jaune:[`#ffc83a`,[.5,.3,.2]],vert:[`#59e36a`,[0,.3,.6]],bois:[`#5b36b8`,[.2,.4,.06]],or:[`#e8b63c`,[1,.2,.03]],velours:[`#8c1236`,[0,.8,.06]],coeur:[`#ff2f6e`,[.12,.14,.32]],verte:[`#1f9d63`,[.1,.1,.4]]},hx={};async function gx(){let e=await new m6().loadAsync(`./a/decors.glb`),t={};e.scene.updateMatrixWorld(!0),e.scene.traverse(e=>{if(!e.isMesh)return;let[n,r]=e.name.split(`-`);(t[n]??=[]).push([r.replace(/_\d+$/,``),e.geometry])});for(let e in t){let n=[],r=[],i=[],a=[];for(let[o,s]of t[e]){let e=s.index?s.toNonIndexed():s,[t,c]=mx[o]||mx.metal,l=fx(t);n.push(...e.attributes.position.array),r.push(...e.attributes.normal.array);for(let t=0;t<e.attributes.position.count;t++)i.push(...l),a.push(...c)}let o=hx[e]=new bo;for(let[e,t]of[[`position`,n],[`normal`,r],[`color`,i],[`aM`,a]])o.setAttribute(e,new ao(t,3))}}var _x=(e,t,n,r,i)=>{e.beginPath();for(let a=0;a<10;a++){let o=i+a*Math.PI/5,s=a%2?r*.382:r;e.lineTo(t+Math.cos(o)*s,n+Math.sin(o)*s)}e.closePath(),e.fill()},vx=(e,t,n,r,i,a,o)=>{let s=a+(r*r-i*i-a*a)/(2*a),c=Math.sqrt(Math.max(0,r*r-s*s)),l=Math.atan2(c,s),u=Math.atan2(c,s-a);e.save(),e.translate(t,n),e.rotate(o),e.beginPath(),e.arc(0,0,r,l,-l,!1),e.arc(a,0,i,-u,u,!0),e.closePath(),e.fill(),e.restore()},yx={},bx={value:0};function xx(e,t,n=t*1.9){let r=new mi,i=t*1.5,a=new ec(new od(i,t,28,10).translate(i/2,0,0),new yd({side:2,uniforms:{m:{value:function(e){if(yx[e])return yx[e];let t=document.createElement(`canvas`);t.width=768,t.height=512;let n=t.getContext(`2d`);if(e===`algerie`)n.fillStyle=`#006233`,n.fillRect(0,0,384,512),n.fillStyle=`#fff`,n.fillRect(384,0,384,512),n.fillStyle=`#d21034`,vx(n,384,256,128,102.4,32,0),_x(n,424,256,64,Math.PI);else if(e===`turquie`)n.fillStyle=`#e30a17`,n.fillRect(0,0,768,512),n.fillStyle=`#fff`,vx(n,256,256,128,102.4,32,0),_x(n,420,256,64,Math.PI);else{n.fillStyle=`#01411c`,n.fillRect(0,0,768,512),n.fillStyle=`#fff`,n.fillRect(0,0,192,512);let e=-Math.atan2(512,576);vx(n,480,256,154,141,41,e),_x(n,480+Math.cos(e)*80,256+Math.sin(e)*80,51,e)}let r=yx[e]=new eu(t);return r.colorSpace=ht,r.anisotropy=8,r}(e)},t:bx,w:{value:i},l:{value:1}},vertexShader:`varying vec2 u;varying float s;uniform float t,w;void main(){u=uv;float k=position.x/w,a=k*7.-t*4.2+position.y/w*1.6;vec3 p=position;p.z+=sin(a)*w*.055*k+sin(a*.47+1.)*w*.04*k;p.y-=k*k*w*.03;s=cos(a)*k;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec2 u;varying float s;uniform sampler2D m;uniform float l;void main(){vec3 c=texture2D(m,u).rgb*(.78+.30*s)*l;gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));a.position.set(t*.03,n-t*.56,0);let o=new xd({color:`#e8b63c`,metalness:1,roughness:.25}),s=new ec(new su(t*.022,t*.028,n,12).translate(0,n/2,0),o),c=new ec(new cd(t*.055,16,12).translate(0,n+t*.03,0),o);return r.add(a,s,c),r.toile=a.material,r}var Sx=class{constructor(e,t,n,r){this.I={},this.P=[],this.dens=r;for(let r in t){let i=this.I[r]=new Tc(t[r][0],t[r][1],n);i.count=0,i.frustumCulled=!1,e.add(i)}this.max=n,this.o=new pi,this.C=new H}met(e,t,n,r,i,a,o,s={}){this.P.length>260&&this.P.shift(),this.P.push({k:e,x:t,y:n,z:r,vx:i,vy:a,vz:o,t:0,vie:1,s:.2,g:9,f:1,rx:px(0,6),ry:px(0,6),rz:px(0,6),wx:px(-7,7),wy:px(-7,7),wz:px(-7,7),...s})}pas(e){let t={},n=this.o,r=0;for(let i of this.P){if(i.t+=e,i.t>=i.vie)continue;this.P[r++]=i;let a=Math.exp(-i.f*e);i.vx*=a,i.vy=i.vy*a-i.g*e,i.vz*=a,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.sol!==void 0&&i.y<i.sol&&(i.y=i.sol,i.vy*=-.45,i.vx*=.7,i.vz*=.7),i.rx+=i.wx*e,i.ry+=i.wy*e,i.rz+=i.wz*e;let o=this.I[i.k],s=t[i.k]||0;if(!o||s>=this.max)continue;let c=i.t/i.vie;n.position.set(i.x,i.y,i.z),n.rotation.set(i.rx,i.ry,i.rz),n.scale.setScalar(i.s*Math.min(1,c*12+.2)*Math.min(1,(1-c)*3)),n.updateMatrix(),o.setMatrixAt(s,n.matrix),o.setColorAt(s,this.C.set(i.c||`#ffffff`)),t[i.k]=s+1}this.P.length=r;for(let e in this.I){let n=this.I[e];n.count=t[e]||0,n.count&&(n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0))}}},Cx=12,wx=class{constructor(e,t){this.max=t,this.L=new Map;let n=this.geo=new bo,r=t*Cx*2;this.p=new no(new Float32Array(r*3),3),this.c=new no(new Float32Array(r*4),4);let i=new Float32Array(r);for(let e=0;e<r;e++)i[e]=e%2?1:-1;for(let e of[this.p,this.c])e.setUsage(bt);n.setAttribute(`position`,this.p),n.setAttribute(`c`,this.c),n.setAttribute(`s`,new no(i,1));let a=[];for(let e=0;e<t;e++)for(let t=0;t<11;t++){let n=(e*Cx+t)*2;a.push(n,n+1,n+2,n+2,n+1,n+3)}n.setIndex(a),n.setDrawRange(0,0),this.m=new ec(n,new yd({transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`attribute vec4 c;attribute float s;varying vec4 C;varying float S;void main(){C=c;S=s;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec4 C;varying float S;void main(){float a=pow(1.-abs(S),1.4)*C.a;gl_FragColor=vec4(C.rgb*(1.+pow(1.-abs(S),6.)),a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.m.frustumCulled=!1,this.m.renderOrder=6,e.add(this.m)}suit(e,t,n,r,i,a){let o=this.L.get(e);if(!o){if(this.L.size>=this.max)return;o={h:[],c:i,w:a},this.L.set(e,o)}o.vu=!0,o.h.unshift([t,n,r]),o.h.length>Cx&&o.h.pop()}pas(e){let t=0,n=this.p.array,r=this.c.array;for(let[i,a]of this.L){if(a.vu||(a.h.pop(),a.h.pop()),a.vu=!1,a.h.length<2){a.h.length||this.L.delete(i);continue}let o=a.h.length;for(let i=0;i<Cx;i++){let s=a.h[Math.min(i,o-1)],c=a.h[Math.max(0,Math.min(i,o-1)-1)],l=a.h[Math.min(i+1,o-1)],u=c[0]-l[0],d=c[1]-l[1],f=c[2]-l[2],p=e.x-s[0],m=e.y-s[1],h=e.z-s[2],g=d*h-f*m,_=f*p-u*h,v=u*m-d*p,y=Math.hypot(g,_,v)||1,b=i>=o?1:i/(o-1),x=a.w*(1-b*.85)/y;for(let e of[-1,1]){let o=(t*Cx+i)*2+ +(e>0);n[o*3]=s[0]+g*x*e,n[o*3+1]=s[1]+_*x*e,n[o*3+2]=s[2]+v*x*e,r[o*4]=a.c[0],r[o*4+1]=a.c[1],r[o*4+2]=a.c[2],r[o*4+3]=(1-b)**1.3*.85}}t++}this.geo.setDrawRange(0,t*11*6),t&&(this.p.needsUpdate=this.c.needsUpdate=!0)}},Tx=class{constructor(e,t){let n=[new ou(1,64).rotateX(-Math.PI/2),new su(1,1,1,40,1,!0).translate(0,.5,0),new cd(1,40,24)];n[3]=n[0],this.g=n,this.i=0,this.L=Array.from({length:t},()=>{let t=new ec(n[0],new yd({transparent:!0,depthWrite:!1,side:2,blending:2,polygonOffset:!0,polygonOffsetFactor:-5,uniforms:{c:{value:new V},u:{value:0},k:{value:0},h:{value:1}},vertexShader:`varying vec3 p,n,v;varying float z;void main(){p=position;vec4 m=modelViewMatrix*vec4(position,1.);z=length(m.xyz);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec3 p,n,v;varying float z;uniform vec3 c;uniform float u,h;uniform int k;float hh(float x){return fract(sin(x*91.7)*4375.5);}void main(){float a=0.,f=1.-u;if(k==0){float r=length(p.xz),e=1.-(1.-u)*(1.-u)*(1.-u),g=atan(p.z,p.x),s=.55+.45*sin(g*23.+sin(g*7.)*3.);a=exp(-abs(r-e*.94)*(26.-14.*u))*1.2+smoothstep(e*.4,e,r)*step(r,e)*.35*s;a*=f*(1.-smoothstep(.95,1.,r));}else if(k==1){float g=atan(p.z,p.x),s=hh(floor(g*9.)),y=p.y;a=(1.-y)*(1.-y)*(.35+.65*smoothstep(.3,1.,fract(y*1.5-u*(1.5+s*2.)+s)))*pow(abs(dot(normalize(n),normalize(v))),1.2)*sin(min(1.,u*5.)*1.5708)*f*.55;}else if(k==2){float q=pow(1.-abs(dot(normalize(n),normalize(v))),2.2);a=(q*1.2+.05)*f;a+=.35*f*smoothstep(.93,1.,sin(p.y*26.-u*20.)*.5+.5)*q;}else{float r=length(p.xz)+1e-3,g=atan(p.z,p.x),w=abs(fract((log(r)/.306-g+u*9.)/6.28318)-.5)*2.;a=smoothstep(.80,1.,w)*(.5+.8*w)*step(r,u*2.2)*(1.-smoothstep(.85,1.,r))*f*1.6;}a*=smoothstep(.4,k==1||k==2?5.:2.5,z);gl_FragColor=vec4(c,clamp(a,0.,1.));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));return t.visible=!1,t.renderOrder=6,t.frustumCulled=!1,e.add(t),t})}met(e,t,n,r,i,a,o,s={}){let c=this.L[this.i=(this.i+1)%this.L.length],l=c.material.uniforms;c.geometry=this.g[e],l.k.value=e,l.c.value.set(...fx(a)).multiplyScalar((s.i||2.6)*.55),c.position.set(t,n+(e===0||e===3?.07:0),r),c.userData={t:0,vie:o,r:i,k:e,h:s.h||i,suit:s.suit},c.visible=!0}pas(e){for(let t of this.L){if(!t.visible)continue;let n=t.userData;n.t+=e;let r=n.t/n.vie;if(r>=1){t.visible=!1;continue}t.material.uniforms.u.value=r,n.suit&&t.position.set(n.suit.x,n.suit.y+(n.k===0||n.k===3?.07:0),n.suit.z);let i=1-(1-r)**3;n.k===1?t.scale.set(n.r*(1-r*.6),n.h*Math.min(1,r*4),n.r*(1-r*.6)):n.k===2?t.scale.setScalar(n.r*(.06+.94*i)):t.scale.set(n.r,1,n.r)}}},Ex=V,e5=e=>{let t=new H(e);return[t.r,t.g,t.b]},t5=class{constructor(e,t){this.max=e,this.n=0,this.P=[];let n=this.geo=new em;n.setAttribute(`position`,new ao([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);let r=(t,r)=>{let i=new _c(new Float32Array(e*r),r);return i.setUsage(bt),n.setAttribute(t,i),i};this.a=r(`a`,4),this.b=r(`b`,4),this.c=r(`c`,4),this.m=new ec(n,new yd({transparent:!0,depthWrite:!1,blending:t?2:1,vertexShader:`attribute vec4 a,b,c;varying vec2 u;varying vec4 C;varying float T,S;void main(){u=position.xy;C=c;T=floor(b.w);S=a.x*7.+a.z*3.;vec4 m=viewMatrix*vec4(a.xyz,1.);float r=a.w;if(T==1.||T==4.){vec3 v=(viewMatrix*vec4(b.xyz,0.)).xyz;float l=length(v.xy);vec2 d=l>1e-4?v.xy/l:vec2(1,0);float L=T==1.?r+length(v)*.028:r;m.xy+=d*u.x*L+vec2(-d.y,d.x)*u.y*r*(T==1.?1.:.55);}else{float q=fract(b.w)*6.28;m.xy+=mat2(cos(q),-sin(q),sin(q),cos(q))*u*r;}gl_Position=projectionMatrix*m;}`,fragmentShader:`precision highp float;varying vec2 u;varying vec4 C;varying float T,S;float h(vec2 p){p=fract(p*vec2(123.3,456.2));p+=dot(p,p+45.3);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}void main(){float r=length(u),a;if(T==0.){a=exp(-r*r*5.)*(1.-smoothstep(.8,1.,r));}else if(T==1.){a=(1.-smoothstep(0.,1.,abs(u.y)))*(1.-smoothstep(.2,1.,abs(u.x)));}else if(T==2.){a=(1.-smoothstep(.2,1.,r+vn(u*2.6+S)*.55-.2))*(.5+.5*vn(u*4.+S));}else if(T==3.){a=smoothstep(.72,.93,r)*(1.-smoothstep(.93,1.,r));}else{a=step(abs(u.x)+abs(u.y),1.);}a*=C.a;if(a<.004)discard;gl_FragColor=vec4(C.rgb,a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.m.frustumCulled=!1,this.m.renderOrder=t?6:5}met(e,t,n,r,i,a,o){this.P.length>=this.max&&this.P.shift(),this.P.push({x:e,y:t,z:n,vx:r,vy:i,vz:a,t:0,vie:.4,r:.1,r2:0,c:[1,1,1],a:1,k:0,g:0,f:1,q:Math.random()*.99,...o})}pas(e){let t=0,{a:n,b:r,c:i}=this;for(let a of this.P){if(a.t+=e,a.t>=a.vie)continue;let o=Math.exp(-a.f*e);a.vx*=o,a.vy=a.vy*o-a.g*e,a.vz*=o,a.fixe||(a.x+=a.vx*e,a.y+=a.vy*e,a.z+=a.vz*e),a.sol!==void 0&&a.y<a.sol&&(a.y=a.sol,a.vy*=-.4),this.P[t]=a;let s=a.t/a.vie,c=a.r+(a.r2?(a.r2-a.r)*(1-(1-s)**3):0);n.setXYZW(t,a.x,a.y,a.z,c),r.setXYZW(t,a.vx,a.vy,a.vz,a.k+a.q),i.setXYZW(t,a.c[0],a.c[1],a.c[2],a.a*(a.k===2?Math.sin(Math.min(1,s*1.2)*Math.PI)**.7:(1-s)**1.2)),t++}this.P.length=t,this.geo.instanceCount=t;for(let e of[n,r,i])e.clearUpdateRanges(),e.addUpdateRange(0,t*4),e.needsUpdate=!0}},n5=e=>l6(e.map(e=>((e=e.index?e.toNonIndexed():e).deleteAttribute(`uv`),e))),r5={b:(e,t,n,r=0,i=0,a=0)=>new iu(e,t,n).translate(r,i,a),c:(e,t,n=12,r=e)=>new su(r,e,t,n)},i5=class{constructor(e,t){this.q=t,this.s=e,this.add=new t5(t.part,!0),this.nor=new t5(t.part>>1,!1),e.add(this.add.m,this.nor.m),this.lum=[],this.Z=new Map,this.tmp=new pi,this.tm=[];let n=(e,t=1)=>new ls({color:new H(e).multiplyScalar(t)}),r=(e,t=.8,n=.3)=>new xd({color:e,metalness:t,roughness:n}),i=(t,n,r=48)=>{let i=new Tc(t,n,r);return i.count=0,i.frustumCulled=!1,e.add(i),i},a=(e,t)=>{let r=n(e,t);return r.side=2,r.transparent=!0,r.blending=2,r.depthWrite=!1,r},o=(e=1)=>new ls({color:new H(e,e,e)}),s=e=>{let t=hx[e].clone();return t.deleteAttribute(`color`),t.deleteAttribute(`aM`),t},c=this.o={G:r5,E:n,M:r,D:hx,fusion:n5,dbl:a,lisse:o,nu:s,matRobot:rx},l=a3.map(e=>K[e]);this.gd={disque:new ou(1,48).rotateX(-Math.PI/2),plan:new od(1,1).rotateX(-Math.PI/2)};for(let e of l)Object.assign(this.gd,e.objets?.(c));this.I={};for(let[e,t]of Object.entries(c3).sort((e,t)=>(e[1].rang||0)-(t[1].rang||0)))if(t.variantes)for(let n=0;n<t.variantes;n++)this.I[e+n]=i(...t.forme(c,this.gd,n));else this.I[e]=i(...t.forme(c,this.gd));let u={tole:[new ld(1).scale(1,.35,.8),r(`#8f969a`,.9,.35)]};for(let e of l)Object.assign(u,e.debris?.(c,this.gd));this.deb=new Sx(e,u,t.niv>1?70:30,t.dens),this.rub=new wx(e,t.niv>0?56:16),this.frm=new Tx(e,t.niv>0?18:9),this.nd=t.marques,this.di=0,this.dec=new Tc(new od(1,1),new yd({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,vertexShader:`attribute vec2 k;varying vec2 u;varying vec2 q;void main(){u=uv*2.-1.;q=k;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 u;varying vec2 q;uniform float t;void main(){float a;vec3 c=vec3(.02);float r=length(u);if(q.x<.5){a=(1.-smoothstep(.1,1.,r))*.8;}else{float w=.10*(1.-u.x*u.x);a=1.-smoothstep(w*.4,w,abs(u.y));}float e=max(0.,t-q.y);c+=vec3(2.,.7,.2)*exp(-e*3.)*(1.-smoothstep(0.,.6,r));a*=1.-smoothstep(9.,12.,e);if(a<.01)discard;gl_FragColor=vec4(c,a*.75);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,uniforms:{t:{value:0}}}),Math.max(1,this.nd)),this.dk=new _c(new Float32Array(Math.max(1,this.nd)*2).fill(-99),2),this.dec.geometry.setAttribute(`k`,this.dk),this.dec.frustumCulled=!1,this.dec.count=this.nd,e.add(this.dec);let d=new dr().makeScale(0,0,0);for(let e=0;e<this.nd;e++)this.dec.setMatrixAt(e,d);this.murs=l.filter(e=>e.murs).map(e=>[e.murs,i(...e.murs.forme(c),e.murs.max)]),this.pil=i(n5([r5.c(.26,.74,16),r5.c(.1,.12,12).translate(0,.43,0)]),r(`#e9e4d4`,.4,.4),6),this.pilb=i(n5([r5.c(.268,.14,16).translate(0,.12,0),r5.c(.268,.14,16).translate(0,-.12,0)]),n(`#3dff8f`,1.8),6),this.sol=(e,t)=>new yd({transparent:!0,depthWrite:!1,side:2,blending:2,polygonOffset:!0,polygonOffsetFactor:-4,uniforms:{c:{value:new Ex(...e5(e))},u:{value:0},a:{value:1},t:{value:0}},vertexShader:`varying vec2 p;varying vec3 w;void main(){p=position.xz;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`varying vec2 p;varying vec3 w;uniform vec3 c;uniform float u,a,t;void main(){float r=length(p),k;${t}gl_FragColor=vec4(c*2.2,clamp(k*a,0.,1.));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),this.F={cercle:`k=smoothstep(.93,.96,r)*(1.-smoothstep(.98,1.,r))+step(r,u)*.22+smoothstep(u-.06,u,r)*step(r,u)*.6;`,bande:`vec2 q=abs(p)*2.;k=.10+.5*step(.94,q.x)+.30*step(.5,fract((w.x+w.z)*.9-t*1.5))*u;`},this.deco={},this.decoG=new mi,e.add(this.decoG)}lin(e){return e5(e)}flash(e,t,n,r,i,a=1,o=.18){this.lum.push({x:e,y:t,z:n,r,c:e5(i),i:a,d:o,t:0}),this.lum.length>12&&this.lum.shift()}onde(e,t,n,r,i,a=.5,o){this.frm.met(0,e,t,n,r,i,a,{i:o})}colonne(e,t,n,r,i,a,o=.8,s){this.frm.met(1,e,t,n,r,a,o,{h:i,...s})}dome(e,t,n,r,i,a=.5,o){this.frm.met(2,e,t,n,r,i,a,o)}spirale(e,t,n,r,i,a=.8,o){this.frm.met(3,e,t,n,r,i,a,o)}lance(e,t,n,r,i,a,o={}){i=Math.ceil(i*Math.min(1.2,this.q.dens+.15));for(let s=0;s<i;s++){let i=G(6.283),c=G(.2,1);this.deb.met(typeof e==`function`?e(s):e,t+Math.cos(i)*(o.etale||0)*c,n,r+Math.sin(i)*(o.etale||0)*c,Math.cos(i)*a*c,(o.haut??a)*G(.5,1.1),Math.sin(i)*a*c,{vie:G(.7,1.3),s:G(.12,.24),...typeof o.p==`function`?o.p(s):o.p})}}gerbe(e,t,n,r,i,a=7,o={}){r=Math.ceil(r*this.q.dens);let s=o.nx||0,c=o.ny||0,l=o.nz||0;for(let u=0;u<r;u++){let r=G(6.283),u=G(-1,1),d=Math.sqrt(1-u*u),f=a*G(.3,1);this.add.met(e,t,n,(Math.cos(r)*d+s)*f,(u+c)*f,(Math.sin(r)*d+l)*f,{k:1,r:G(.012,.035),vie:G(.15,.5),c:i.map(e=>e*3.4),g:14,f:2.5,...o.p})}}fumee(e,t,n,r,i,a=.5,o=1.5,s=.9,c=.35){r=Math.ceil(r*this.q.dens);for(let l=0;l<r;l++)this.nor.met(e+G(-.2,.2),t+G(-.1,.3),n+G(-.2,.2),G(-o,o),G(0,o),G(-o,o),{k:2,r:a*.4,r2:a*G(1,2),vie:s*G(.6,1.2),c:i,a:c,f:2.2,g:-.4})}anneau(e,t,n,r,i,a=.35,o=3){this.add.met(e,t,n,0,0,0,{k:3,r:r*.1,r2:r,vie:a,c:e5(i).map(e=>e*o)})}lueur(e,t,n,r,i,a=.12,o=3){this.add.met(e,t,n,0,0,0,{k:0,r,vie:a,c:e5(i).map(e=>e*o)})}marque(e,t,n,r,i,a,o,s=0,c=0,l){if(!this.nd)return;let u=this.tmp;u.position.set(e+r*.02,t+i*.02,n+a*.02),u.up.set(0,Math.abs(i)>.9?0:1,+(Math.abs(i)>.9)),u.lookAt(e+r,t+i,n+a),u.rotateZ(s?c:G(6)),u.scale.set(o*2,o*2,1),u.updateMatrix(),u.scale.setScalar(1),u.up.set(0,1,0),this.dec.setMatrixAt(this.di,u.matrix),this.dk.setXY(this.di,s,l),this.dec.instanceMatrix.needsUpdate=this.dk.needsUpdate=!0,this.di=(this.di+1)%this.nd}eclair(e,t,n,r=.03,i=.16,a=1){let o=t[0]-e[0],s=t[1]-e[1],c=t[2]-e[2],l=Math.hypot(o,s,c)||1,u=Math.min(26,Math.max(3,Math.ceil(l/.55))),d=e;for(let t=1;t<=u;t++){let f=t/u,p=t===u?0:Math.min(.55,l*.07),m=[e[0]+o*f+G(-p,p),e[1]+s*f+G(-p,p),e[2]+c*f+G(-p,p)],h=[m[0]-d[0],m[1]-d[1],m[2]-d[2]];this.add.met((d[0]+m[0])/2,(d[1]+m[1])/2,(d[2]+m[2])/2,h[0]*19,h[1]*19,h[2]*19,{k:1,r,vie:i*G(.7,1.2),c:n,f:0,fixe:1}),a&&Math.random()<.22&&l>2&&this.eclair(m,[m[0]+G(-1,1),m[1]+G(-1,.6),m[2]+G(-1,1)],n,r*.6,i,0),d=m}}impact(e,t){let n=c3[e.type],r=n.couleur;n.impact?.(this,e);let i={nx:(e.nx||0)*.7,ny:(e.ny||0)*.7,nz:(e.nz||0)*.7};if(this.gerbe(e.x,e.y,e.z,e.k===`tissu`||e.k===`tapis`?3:7,e.k===`metal`||e.sur?[1,.75,.4]:e5(r),6,i),this.lueur(e.x,e.y,e.z,.4,r,.1,2.5),!e.sur){e.k===`tissu`?this.fumee(e.x,e.y,e.z,3,[.5,.5,.4],.4,1,.7,.3):e.k!==`verre`&&this.fumee(e.x,e.y,e.z,2,[.62,.61,.58],.4,.8,.7,.3);let[r,i]=n.marque||[.16,0];n.marque!==null&&this.marque(e.x,e.y,e.z,e.nx,e.ny,e.nz,r,i,e.roul||0,t)}}tirs(e,t,n){let r=this.tmp,i={},a=(e,t)=>typeof e==`function`?e(t):e;for(let e in this.I)i[e]=0;for(let o of e.tirs){let e=c3[o.type],s=e.variantes?o.type+o.n%e.variantes:o.type,c=this.I[s];if(!c||i[s]>=c.instanceMatrix.count)continue;let l=o.x,u=o.y,d=o.z;if(e.decale){let[t,n]=e.decale(o);l+=t,d+=n}r.position.set(l,u,d),r.lookAt(l-o.vx,u-o.vy,d-o.vz);let f=a(e.trainee,o);f&&t>0&&this.rub.suit(o,l,u,d,f[0],f[1]),o.roul&&r.rotateZ(o.roul),e.tourne?.(r,o,n),r.updateMatrix(),r.scale.setScalar(1),c.setMatrixAt(i[s],r.matrix),e.teinte&&(c.setColorAt(i[s],new H(e.teinte(o))),c.instanceColor.needsUpdate=!0),i[s]++;let p=a(e.trait,o);e.sillage?e.sillage(this,o,p):(this.q.dens>.3||Math.random()<.5)&&this.add.met(o.x-o.vx*t*.5,o.y-o.vy*t*.5,o.z-o.vz*t*.5,o.vx*.25,o.vy*.25,o.vz*.25,{k:1,r:e.large||.03,vie:.13,c:p,a:.7,f:0})}for(let e in this.I){this.I[e].count=i[e],i[e]&&(this.I[e].instanceMatrix.needsUpdate=!0);let t=this.I[e].material.uniforms;t?.t&&(t.t.value=n)}for(let[t,n]of this.murs){let i=0;for(let a of e.murs)t.est(a)&&i<t.max&&(i=t.place(n,i,a,r));r.scale.setScalar(1),n.count=i,i&&(n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0))}let o=0;r.rotation.set(0,0,0);for(let t of e.piles)t.t<=0&&(r.position.set(t.x,t.y+.65+Math.sin(n*2+t.x)*.08,t.z),r.rotation.set(.2,n*1.4,0),r.updateMatrix(),this.pil.setMatrixAt(o,r.matrix),this.pilb.setMatrixAt(o++,r.matrix));this.pil.count=this.pilb.count=o,this.pil.instanceMatrix.needsUpdate=this.pilb.instanceMatrix.needsUpdate=!0,r.rotation.set(0,0,0);for(let t of a3)K[t].image?.(this,e,n)}zones(e,t,n){for(let[t,n]of this.Z)e.zones.includes(t)||(this.s.remove(n),n.traverse(e=>{e.isMesh&&e.material.uniforms&&e.material.dispose(),e.isInstancedMesh&&e.dispose()}),n.jete?.dispose(),this.Z.delete(t));for(let r of e.zones){let i=l3[r.y0];if(!i)continue;let a=this.Z.get(r),o=e.J.get(r.id),s=o?K[o.kind].e:`#fff`,c=r.tel||.01;if(!a){a=new mi,this.Z.set(r,a),this.s.add(a),a.position.set(r.x,r.y,r.z);let e=a.ajoute=(e,t,n,r,i,o=.06)=>{let s=new ec(e,t);return s.scale.set(n,r,i),s.position.y=o,a.add(s),s};i.cree?.(this,a,r,s,e)}let l=Math.min(1,r.t/c),u=r.t-c,d=Math.max(0,(r.life-r.t)/(r.life-c));if(a.d){let e=a.d.material.uniforms;e.u.value=l,e.t.value=n,e.a.value=u>0?d*1.4:1}i.anime?.(this,a,r,{S:e,t:n,dt:t,c:s,tel:c,u:l,ap:u,fin:d})}}zoneHit(e,t,n){l3[e.y0]?.eclate?.(this,e,t,n)}decor(e,t,n,r){for(let e of[...this.decoG.children])this.decoG.remove(e);if(this.da=null,!e)return;if(!this.deco[e]){let t=new mi,n=xy(e.length*77+5),r=(e,t,n,r)=>new xd({color:e,metalness:t,roughness:n,emissive:r||`#000`}),i=this.tmp,a=(e,n,r,a)=>{let o=new Tc(e,n,r);o.frustumCulled=!1;for(let e=0;e<r;e++)i.position.set(0,0,0),i.rotation.set(0,0,0),i.scale.setScalar(1),a(i,e),i.updateMatrix(),o.setMatrixAt(e,i.matrix);return i.scale.setScalar(1),i.rotation.set(0,0,0),t.add(o),o},o=(e,t,r,i,a,o=0)=>{let s=t/r*6.283+n()*.3,c=i+n()*(a-i);e.position.set(Math.cos(s)*c,o,Math.sin(s)*c)},s=rx();K[e].ter.decor({g:t,r:n,M:r,mk:a,cer:o,mr:s,col:(e,t,n)=>e.setColorAt(t,new H(n)),liste:(e,t)=>{let r=new dr,i=[];for(let a=0;a<t;a++){e.getMatrixAt(a,r);let t=new Ex,o=new hn,s=new Ex;r.decompose(t,o,s),i.push({p:t,e:new xr().setFromQuaternion(o),s:s.x,h:n()*6.28,v:.5+n()})}return i},anime:(e,t,n)=>{t.forEach((t,r)=>{i.position.copy(t.p),i.rotation.copy(t.e),i.scale.setScalar(t.s),n(i,t,r),i.updateMatrix(),e.setMatrixAt(r,i.matrix)}),i.scale.setScalar(1),i.rotation.set(0,0,0),e.instanceMatrix.needsUpdate=!0},X:this,gd:this.gd,G:r5,D:hx,fusion:n5,drapeau:xx}),this.deco[e]=t}let i=this.deco[e];i.pose?.(t,n,r),this.decoG.position.set(t,0,n),this.decoG.add(i),this.da=i}pas(e,t){this.tm=this.tm.filter(t=>(t.t-=e)>0||(t.f(),!1)),this.dec.material.uniforms.t.value=t,this.add.pas(e),this.nor.pas(e),this.deb.pas(e),this.frm.pas(e),this.rub.pas(this.cam.position),bx.value=t;for(let t of this.lum)t.t+=e;this.lum=this.lum.filter(e=>e.t<e.d);let n=this.da;n&&(n.chaque?.(t,e),n.anim?(this.q.niv>0||(this.pa=!this.pa))&&n.anim(t):n.a&&this.q.niv>0&&(n.a.rotation.y=t*.02))}},a5=[{n:`Économe`,niv:0,dpr:.8,part:260,dens:.35,marques:0,aniso:1},{n:`Équilibré`,niv:1,dpr:1.2,part:700,dens:.65,marques:30,aniso:4},{n:`Beau`,niv:2,dpr:1.5,part:1600,dens:1,marques:60,aniso:8,post:1,msaa:2},{n:`Ultra`,niv:3,dpr:2,part:3e3,dens:1.7,marques:140,aniso:16,post:1,msaa:4}],o5=(e,t,n)=>e+(t-e)*n,s5=class{constructor(e,t){this.q=a5[t],this.cv=e;let n=this.r=new mv({canvas:e,antialias:!this.q.post&&this.q.niv>0,powerPreference:`high-performance`,stencil:!1});n.toneMapping=4,n.toneMappingExposure=1.7,n.autoClear=!1,n.info.autoReset=!1,this.ech=1,this.s=new Si,this.cam=new vp(78,1,.06,400),this.cam.rotation.order=`YXZ`,this.v=new Si,this.vc=new vp(58,1,.02,10),this.rob=new Map,this.t=0,this.sec=0,this.recul=0,this.pli=0,this.tilt=0,this.ab=0,this.pas=0,this.env={}}async charge(e){let[t]=await Promise.all([b8(this.q,e),T8().then(e),gx().then(e)]);this.c=t,this.s.add(t.G,t.lointain),this.fx=new i5(this.s,this.q),this.fx.cam=this.cam;let n=this.pm=new xh(this.r),r=new Si;r.add(t.G),this.env[``]=n.fromScene(r,.01,.1,120,{position:new V(-2,6,1)}).texture,this.s.add(t.G),this.s.environment=this.v.environment=this.env[``];let i=new Sp(`#fff1dc`,210,0,1.7);i.position.copy(p8.amp.value),this.amp=i,this.s.add(i),this.pl=[0,1].map(()=>{let e=new Sp(`#fff`,0,14,1.6);return this.s.add(e),e}),this.vl=new Tp(`#fff1dc`,2.1),this.v.add(this.vl,this.vl.target),this.vp=new Sp(`#fff`,0,6,1.5),this.vp.position.set(0,0,-1.2),this.v.add(this.vp),this.q.post&&(this.bl=new c6(new B(256,256),.42,.55,1.05),this.fin=new a6(new yd({uniforms:{m:{value:null},ab:{value:0},t:{value:0},vi:{value:0}},vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 u;uniform sampler2D m;uniform float ab,t,vi;float h(vec2 p){p=fract(p*vec2(123.3,456.2));p+=dot(p,p+45.3);return fract(p.x*p.y);}void main(){vec2 d=u-.5;float r=dot(d,d);vec2 o=d*(ab*.05+r*.004);vec3 c=vec3(texture2D(m,u-o).r,texture2D(m,u).g,texture2D(m,u+o).b);c=min(c,vec3(24.));c*=1.-r*(.55+vi);c*=1.+(h(gl_FragCoord.xy*.731+fract(t)*61.)-.5)*.05;gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}))),this.taille(),this.ecran([])}taille(){let e=lx.w,t=lx.h,n=Math.min(devicePixelRatio||1,this.q.dpr)*this.ech;this.r.setPixelRatio(n),this.r.setSize(e,t,!1),this.cam.aspect=this.vc.aspect=e/t,this.cam.fov=e<t?92:78,this.vc.fov=e<t?74:56,this.cam.updateProjectionMatrix(),this.vc.updateProjectionMatrix(),this.q.post&&(this.rt?.dispose(),this.rt=new cr(e*n|0,t*n|0,{type:_,samples:this.q.msaa}),this.bl.setSize(e*n|0,t*n|0))}robot(e,t){let n=this.rob.get(e);return n&&n.kind!==t&&(this.s.remove(n.g),n=null),n||(n=new cx(t),this.rob.set(e,n),this.s.add(n.g)),n}oublie(e){for(let[t,n]of this.rob)e.has(t)||(this.s.remove(n.g),this.rob.delete(t))}bras(e){this.br?.kind!==e&&(this.br&&this.v.remove(this.br.g),this.br=new cx(e,!0),this.br.g.rotation.order=`YXZ`,this.v.add(this.br.g))}secoue(e){this.sec=Math.min(1.4,this.sec+e)}ecran(e,t){let{g:n,cv:r,te:i}=this.c.ecran,a=r.width,o=r.height,s=(e,t,r,i,a,o=`left`,s=700)=>{n.font=`${s} ${i}px "Saira Variable",sans-serif`,n.fillStyle=a,n.textAlign=o,n.fillText(e,t,r)},c=n.createLinearGradient(0,0,a,o);c.addColorStop(0,`#0b2c26`),c.addColorStop(1,`#071514`),n.fillStyle=c,n.fillRect(0,0,a,o),n.strokeStyle=`rgba(216,164,58,.35)`,n.lineWidth=2;for(let e=0;e<9;e++)n.save(),n.translate(a-120,120),n.rotate(e*Math.PI/8),n.strokeRect(-70,-70,140,140),n.restore();s(`TERRITOIRE`,40,82,60,`#f1ecdf`,`left`,800),s(t||`La chambre est ouverte`,42,122,26,`#9fb8b0`,`left`,500),e.slice(0,7).forEach((e,t)=>{let r=176+t*36;n.fillStyle=e.c,n.fillRect(42,r-20,8,24),s(e.n,64,r,28,e.moi?`#fff`:`#cfd8d3`,`left`,e.moi?800:500),s(String(e.k),500,r,30,`#d8a43a`,`right`,800)}),i.needsUpdate=!0}async prepare(e){this.pret??=new Map;for(let t of e){if(this.pret.has(t))continue;let e=f8[t],n=new Si;this.pret.set(t,n);for(let t of[...this.c.G.children,...this.c.lointain.children])if(t.userData.pour){let r=new ec(t.geometry,t.userData.pour(e));n.add(r)}let r=null;this.tid||(this.fx.decor(t,0,0,{m:[0,0,0,0,0,0]}),r=this.fx.deco[t],this.fx.decor(null));let i=this.r.getRenderTarget();this.rp??=new cr(4,4,{type:_});let a=[];for(let e of this.q.post?[this.rp]:[null,this.rp])this.r.setRenderTarget(e),a.push(this.r.compileAsync(n,this.cam)),r&&a.push(this.r.compileAsync(r,this.cam,this.s));this.r.setRenderTarget(i),await Promise.all(a).catch(()=>{})}}territoire(e,t){let n=e?.ter,r=this.c;if(n){let e=f8[n.kind];if(this.tid!==n&&(this.tid=n,p8.tk.value=e,r.pour(e),p8.tc.value.set(n.x,n.y,n.z),this.fx.decor(n.kind,n.x,n.z,n),r.lointain.visible=!0,r.lointain.position.set(n.x,0,n.z),!this.env[n.kind])){let e=new Si,t=K[n.kind].ter.sol;if(e.add(r.lointain),t){let r=new ec(new ou(30,24).rotateX(-Math.PI/2),new ls({color:t}));r.position.set(n.x,-.5,n.z),e.add(r)}this.env[n.kind]=this.pm.fromScene(e,.02,.1,300,{position:new V(n.x,2,n.z)}).texture,this.s.add(r.lointain)}let t=Math.max(0,n.t-.35)/(_3-.35);p8.tr.value=t<1?42*t*t*t:60,p8.ta.value=t<1?.55:0,p8.te.value=Math.min(1,Math.max(0,n.t-1.2));let i=t>.45;this.s.environment=this.v.environment=i?this.env[n.kind]:this.env[``],this.amp.intensity=i?K[n.kind].ter.lampe:210,this.ferme=1}else this.ferme>0&&(this.ferme-=t*1.7,this.tid=null,p8.tr.value=Math.max(0,30*this.ferme**2),p8.ta.value=1.5,p8.te.value=0,this.s.environment=this.v.environment=this.env[``],this.amp.intensity=210,this.ferme<=0&&(p8.tk.value=0,r.pour(0),p8.tr.value=0,r.lointain.visible=!1,this.fx.decor(null)));this.fx.decoG.visible=p8.tr.value>24}image(e,t,n,r={}){this.t+=n,p8.t.value=this.t;let i=this.cam,a=e?.J.get(t);this.territoire(e,n);let o=0,s=p8.omb.value;for(let e of s)e.w=0;if(e){this.oublie(new Set(e.J.keys()));let t=[...e.J.values()];for(let e of t){let t=this.robot(e.id,e.kind);e.mort&&!t.casse&&e.hp<=0&&t.brise(e.vx,e.vy,e.vz),!e.mort&&t.casse&&t.repare(),e.nait>0&&(e.nait-=n);let i=uy(e.x,e.z,e.y+.1)[0],c=t.ph;if(t.anime(e,n,i),!e.mort&&e.ground&&Math.floor(c/Math.PI)!==Math.floor(t.ph/Math.PI)&&t.cour>.4&&r.pas?.(e),t.g.visible=e!==a||!!e.mort||!!r.cine,e.nait>0&&!e.mort){let n=1-e.nait/.45;t.g.scale.multiply(new V(.35+.65*n,.05+n*(1.95-n),.35+.65*n))}if(!e.mort&&o<6&&!s.full&&s[o++].set(e.x,e.y,e.z,K[e.kind].taille),e.jet&&!e.mort){let t=Math.cos(e.yaw),n=Math.sin(e.yaw);for(let r of[-1,1]){let i=e.x+t*.09*r+n*.24,o=e.z-n*.09*r+t*.24,s=e.y+(e.pl?.5:1);e!==a&&(this.fx.lueur(i,s-.12,o,.16,K[e.kind].e,.07,3),this.fx.add.met(i,s-.1,o,e.vx*.3,-9,e.vz*.3,{k:1,r:.05,vie:.12,c:[2.6,1.7,.8]})),Math.random()<.35&&this.fx.fumee(i,s-.5,o,1,[.6,.6,.6],.35,.4,.5,.14)}}if(e.esq>0&&e!==a)for(let t=0;t<3;t++)this.fx.add.met(e.x+(Math.random()-.5)*.6,e.y+Math.random()*1.6,e.z+(Math.random()-.5)*.6,e.vx*.5,0,e.vz*.5,{k:1,r:.02,vie:.2,c:new H(K[e.kind].e).toArray().map(e=>e*2)});K[e.kind].aura?.(this.fx,e)}for(let e of t)e.mort||(K[e.kind].armure?.(this.fx,e,e===a),e.gel>0&&e!==a&&Math.random()<.3&&this.fx.fumee(e.x,e.y+.4,e.z,1,[.75,.9,1],.5,.5,.6,.3));e.etat&&(this.fx.tirs(e,n,this.t),this.fx.zones(e,n,this.t))}this.fx.pas(n,this.t);let c=[...this.fx.lum].sort((e,t)=>t.i*t.r-e.i*e.r);for(let e=0;e<4;e++){let t=c[e],n=p8.lum.value[e];if(t){let r=1-t.t/t.d;n.set(t.x,t.y,t.z,t.r),p8.lumC.value[e].set(...t.c).multiplyScalar(t.i*r),e<2&&(this.pl[e].position.set(t.x,t.y,t.z),this.pl[e].color.setRGB(...t.c),this.pl[e].intensity=t.i*r*14)}else n.w=0,e<2&&(this.pl[e].intensity=0)}this.sec=Math.max(0,this.sec-n*2.6);let l=this.sec*this.sec,u=e=>Math.sin(this.t*e)*Math.sin(this.t*e*1.7+2),d=!1;if(r.menu)r.menu(i,this.t);else if(a&&r.cine){let e=r.cine,n=Math.max(0,Math.min(1,(1-e)/.78)),o=n*n*(3-2*n),s=a.yaw+3.5-o*1.5,c=1.75+o*2.5,d=a.x+Math.sin(s)*c,f=a.z+Math.cos(s)*c,p=a.y+.45+o*2.3,m=52+o*26+Math.max(0,1-Math.abs(n-.5)*9)*12;Math.abs(i.fov-m)>.01&&(i.fov=m,i.updateProjectionMatrix());let h=py(a.x,a.y+1.2,a.z,d-a.x,p-a.y-1.2,f-a.z),g=h?Math.max(.25,h.t*.9):1;i.position.set(a.x+(d-a.x)*g,a.y+1.2+(p-a.y-1.2)*g,a.z+(f-a.z)*g),i.lookAt(a.x,a.y+1.2+o*.5,a.z),i.rotateZ((1-o)*-.14+u(29)*l*.04);for(let[e,n]of this.rob)e!==t&&n.g.position.distanceTo(i.position)<2.4&&(n.g.visible=!1)}else if(a&&a.mort){let t=e.J.get(r.tueur),o=t?Math.atan2(a.x-t.x,a.z-t.z):a.yaw,s=a.x+Math.sin(o)*3.4,c=a.z+Math.cos(o)*3.4,l=py(a.x,a.y+1.3,a.z,s-a.x,1.1,c-a.z),u=l?Math.max(.2,l.t*.9):1;i.position.lerp(new V(a.x+(s-a.x)*u,a.y+1.3+1.1*u,a.z+(c-a.z)*u),1-Math.exp(-6*n)),t&&i.lookAt(t.x,t.y+1,t.z)}else if(a){d=!0,Math.hypot(a.vx,a.vz);let e=this.rob.get(t),r=e?e.ph:0,o=e?e.cour:0;this.recul=o5(this.recul,0,1-Math.exp(-13*n)),this.pli=o5(this.pli,0,1-Math.exp(-9*n)),this.tilt=o5(this.tilt,-a.inp.mx*.018-(a.esq>0?a.inp.mx*.06:0),1-Math.exp(-9*n)),this.yl=this.yl===void 0||Math.abs(this.yl-a.y)>3?a.y:o5(this.yl,a.y,a.ground?1-Math.exp(-22*n):1),i.position.set(a.x,this.yl+(this.oe=o5(this.oe??1.5,bv(a),1-Math.exp(-13*n)))+Math.abs(Math.cos(r))*.045*o-this.pli*.3,a.z),i.rotation.set(a.inp.pitch+this.recul*.035+u(31)*l*.05,a.inp.yaw+u(27)*l*.05,this.tilt+u(23)*l*.05);let s=(lx.portrait?92:78)+(a.esq>0?9:0)+(a.jet?3:0);Math.abs(i.fov-s)>.05&&(i.fov=o5(i.fov,s,1-Math.exp(-12*n)),i.updateProjectionMatrix()),this.bras(a.kind);let f=this.br,p=f.B,m=Math.max(0,1-a.anT/.24),h=a.anT<.55?a.an:``,g=K[a.kind].corps,_=s3[h],v=h===`tir`||!!_?.tir,y=Math.sin(r)*.03*o,b=Math.cos(r*.5)*.012*o;if(f.g.scale.setScalar(1),f.g.position.set(b,-1.43+y*.5-this.pli*.12+Math.sin(this.t*1.7)*.006,-.02+this.recul*.05),a.pl&&(f.g.position.y-=.1),f.g.rotation.set(-this.recul*.03,0,0),this.vd=o5(this.vd||0,Math.max(-1,Math.min(1,a.vy/9)),1-Math.exp(-8*n)),f.g.position.y-=this.vd*.035,n>0){let e=Math.atan2(Math.sin(a.inp.yaw-(this.ya??a.inp.yaw)),Math.cos(a.inp.yaw-(this.ya??a.inp.yaw)))/n,t=(a.inp.pitch-(this.pa??a.inp.pitch))/n;this.ya=a.inp.yaw,this.pa=a.inp.pitch,this.bx=o5(this.bx||0,Math.max(-1,Math.min(1,e*.16)),1-Math.exp(-11*n)),this.by=o5(this.by||0,Math.max(-1,Math.min(1,t*.16)),1-Math.exp(-11*n))}f.g.position.x+=this.bx*.055,f.g.position.y-=this.by*.04,f.g.rotation.y-=this.bx*.07,f.g.rotation.z+=this.bx*.05-a.inp.mx*.02;let x=Math.min(1,Math.max(0,a.inv-1.3)/.7);f.g.position.y-=x*x*.55,f.g.rotation.x-=x*.5;for(let[e,t]of[[`D`,1],[`G`,-1]]){let r=t>0?a.main!==!1:a.main===!1,i={x:.82,z:t*-.1,a:.86,y:t*.16};if(g.vue?.(i,t),a.an===`geste`&&a.anT<1.6){let e=Math.min(1,a.anT*6,(1.6-a.anT)*5);(t>0||a.geste%2)&&(i.x+=.75*e,i.z+=Math.sin(this.t*12)*.25*e)}v?g.vueTir?g.vueTir(i,a,r,t):(r||g.deux)&&(i.x+=m*.12,i.a+=m*.22):_?.pose?.vue(i,a,t),a.jet&&(i.x-=.1,i.z+=t*.1);let o=1-Math.exp(-(v?60:24)*n),s=p[`bras`+e].rotation;s.set(o5(s.x,i.x,o),o5(s.y,i.y,o),o5(s.z,i.z,o)),p[`avant`+e].rotation.set(o5(p[`avant`+e].rotation.x,i.a,o),0,0)}let S=new V().copy(p8.amp.value).sub(i.position).normalize().applyQuaternion(i.quaternion.clone().invert());this.vl.position.copy(S.multiplyScalar(3)),this.vs=o5(this.vs||0,p8.tr.value>8?0:((e,t,n)=>e>E8.x+.1&&Math.abs(n-E8.z)<1.7&&t<ex.haut?.62:tx&&t<tx.y0&&Math.abs(e-tx.cx)<tx.hx&&Math.abs(n-tx.cz)<tx.hz?.55:0)(i.position.x,i.position.y,i.position.z),1-Math.exp(-6*n)),this.vl.intensity=this.amp.intensity/90*(1-this.vs),this.v.environmentIntensity=1-this.vs,this.v.environmentRotation.set(0,-i.rotation.y,0);let C=c[0];if(this.vp.intensity=0,C){let e=Math.hypot(C.x-a.x,C.y-a.y-1,C.z-a.z);e<6&&(this.vp.color.setRGB(...C.c),this.vp.intensity=C.i*(1-C.t/C.d)*2.2/(1+e))}}this.ab=Math.max(0,this.ab-n*2.5);let f=this.r;if(f.info.reset(),this.q.post){f.setRenderTarget(this.rt),f.clear(),f.render(this.s,i),d&&(f.clearDepth(),f.render(this.v,this.vc)),this.bl.render(f,null,this.rt,n,!1),f.setRenderTarget(null);let e=this.fin.material.uniforms;e.m.value=this.rt.texture,e.ab.value=this.ab,e.t.value=this.t,e.vi.value=r.vi||0,this.fin.render(f)}else f.setRenderTarget(null),f.clear(),f.render(this.s,i),d&&(f.clearDepth(),f.render(this.v,this.vc))}},c5={metalL:5,metalM:5,metalP:5,plaqueL:5,plaqueP:5,verre:5,verreP:5,poing:5,mou:5,bois:5,pierre:5,pasT:5,pasP:5,pasB:5,lame:5,air:4,clic:2,etain:5,planche:5,verreL:5,neige:5,poingM:5,divers:5,grince:3,porte:4,pot:3,livre:3,pieces:2,zap:5,rebut:5,phase:5},l5={metalL:[`pot`,`porte`,`plaqueL`],metalM:[`etain`,`pot`],metalP:[`etain`,`pieces`,`divers`],plaqueP:[`divers`,`etain`],plaqueL:[`porte`,`metalL`],bois:[`planche`,`livre`],verre:[`verreL`],verreP:[`verre`],poing:[`poingM`],mou:[`poingM`,`livre`],pierre:[`planche`,`divers`],clic:[`divers`]},u5=class{constructor(){this.B={},this.der={},this.vol=.8,this.or={x:0,y:0,z:0,yaw:0},this.nb=0}async reveille(){if(this.c){this.c.state!==`running`&&this.c.resume();return}let e=this.c=new(window.AudioContext||window.webkitAudioContext);this.g=e.createGain(),this.g.gain.value=this.vol;let t=e.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,this.lp=e.createBiquadFilter(),this.lp.type=`lowpass`,this.lp.frequency.value=2e4,this.g.connect(this.lp).connect(t).connect(e.destination),this.dir=e.createGain(),this.dir.gain.value=this.vol,this.dir.connect(t);let n=(t,n)=>{let r=e.createBuffer(2,e.sampleRate*t,e.sampleRate);for(let e=0;e<2;e++){let t=r.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=(Math.random()*2-1)*(1-e/t.length)**n}return r};this.salle=e.createConvolver(),this.salle.buffer=n(.45,4),this.vaste=e.createConvolver(),this.vaste.buffer=n(2.6,2.6),this.es=e.createGain(),this.es.gain.value=.22,this.ev=e.createGain(),this.ev.gain.value=0,this.es.connect(this.salle).connect(this.lp),this.ev.connect(this.vaste).connect(this.lp);let r=(this.bruit=e.createBuffer(1,e.sampleRate*2,e.sampleRate)).getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;for(let t in c5){this.B[t]=[];for(let n=0;n<c5[t];n++)fetch(`./a/s/${t}${n}.ogg`).then(e=>e.arrayBuffer()).then(t=>e.decodeAudioData(t)).then(e=>this.B[t].push(e)).catch(()=>{})}}regle(e){this.vol=e,this.g&&(this.g.gain.value=e,this.dir.gain.value=e)}espace(e){this.c&&this.ev.gain.setTargetAtTime(e?.5:0,this.c.currentTime,.3)}lent(e){this.c&&this.lp.frequency.setTargetAtTime(e<1?900:2e4,this.c.currentTime,e<1?.03:.12),this.k=e}sortie(e,t){let n=this.c,r=n.createGain(),i=e,a=0;if(t){let e=t.x-this.or.x,n=t.y-this.or.y,r=t.z-this.or.z,o=Math.hypot(e,n,r);i*=1/(1+(o/6)**1.6),o>.8&&(a=(e*Math.cos(this.or.yaw)-r*Math.sin(this.or.yaw))/o*.8)}r.gain.value=i;let o=n.createStereoPanner();return o.pan.value=a,r.connect(o),o.connect(this.g),o.connect(this.es),o.connect(this.ev),r}pret(){return this.c&&this.c.state===`running`&&this.nb<34}joue(e,t=1,n=null,r=1,i={}){if(!this.pret())return;l5[e]&&Math.random()<.34&&(e=vy(l5[e]));let a=this.B[e];if(!a?.length)return;let o=Math.random()*a.length|0;o===this.der[e]&&(o=(o+1)%a.length),this.der[e]=o;let s=this.c.createBufferSource();s.buffer=a[o],s.playbackRate.value=r*G(.86,1.16)*(this.k<1?.6:1);let c=this.c.createBiquadFilter();c.type=i.f||`peaking`,c.frequency.value=i.hz||G(500,3500),c.gain.value=G(-7,7),s.connect(c).connect(this.sortie(t*G(.8,1.1),n)),this.fin(s),s.start(this.c.currentTime+(i.dans||0))}grain(e,t,n=`blanc`,r=.15,i=2e3,a={}){if(!this.pret())return;let o=this.c,s=o.sampleRate;r*=G(.7,1.4);let c=r*s|0,l=o.createBuffer(1,c,s),u=l.getChannelData(0),d=2+Math.random()*(a.g||6)|0,f=Array.from({length:d},()=>[Math.random()**1.6*c*.8,G(.004,.06)*s,G(.3,1),G(.3,1.8)]);f[0][0]=0;let p=0,m=0,h=0,g=1,_=Array.from({length:5},()=>[G(.5,4.7)*i/s*6.283,G(3,22),Math.random()*6]);for(let e=0;e<c;e++){let t=Math.random()*2-1;if(n===`blanc`)m=t;else if(n===`brun`)h=(h+t*.06)*.985,m=h*5;else if(n===`crepite`)m=Math.random()<.004+.03*(1-e/c)?t*2.5:m*.55;else if(n===`cran`)--g<=0&&(g=G(2,34)*(1+2*e/c)|0,p=t),m=p;else{m=t*.12;let n=e/s;for(let t of _)m+=Math.sin(e*t[0]+t[2])*Math.exp(-n*t[1]*2.2)*.28}let r=0;for(let t of f){let n=(e-t[0])/t[1];n>0&&(r+=t[2]*Math.min(1,n*9)*Math.exp(-n*t[3]))}u[e]=m*Math.min(1.2,r)*Math.min(1,(c-e)/300)}let v=o.createBufferSource();v.buffer=l,v.playbackRate.value=this.k<1?.55:1;let y=o.createBiquadFilter(),b=o.currentTime+(a.dans||0);y.type=n===`metal`?`highpass`:vy([`bandpass`,`bandpass`,`lowpass`]),y.Q.value=G(.4,2.4),y.frequency.setValueAtTime(n===`metal`?i*.4:i*G(.6,1.6),b),n!==`metal`&&y.frequency.exponentialRampToValueAtTime(Math.max(60,i*G(.25,2.4)),b+r),v.connect(y).connect(this.sortie(e,t)),this.fin(v),v.start(b)}ambiance(e,t=0){if(!this.pret())return;if(!this.fond){let e=this.c.createBufferSource(),t=this.c.createBiquadFilter(),n=this.fond=this.c.createGain();e.buffer=this.bruit,e.loop=!0,e.playbackRate.value=.4,t.type=`lowpass`,t.frequency.value=210,n.gain.value=0,this.fondF=t,e.connect(t).connect(n).connect(this.g),e.start()}if(this.fond.gain.setTargetAtTime(.05,this.c.currentTime,.5),this.fondF.frequency.setTargetAtTime(t?95:210+Math.sin(this.c.currentTime*.31)*45,this.c.currentTime,.3),(this.am=(this.am??4)-e)>0)return;this.am=G(3.5,12);let n={x:G(-10,10),y:G(0,9),z:G(-13,13)};yy(()=>this.joue(`grince`,.3,n,G(.5,.9)),()=>this.joue(`planche`,.16,n,G(.5,.8)),()=>this.grain(.14,n,`crepite`,.5,1800,{g:10}),()=>this.grain(.18,n,`brun`,1.1,260),()=>this.joue(`air`,.2,n,G(.5,.8)),()=>this.joue(`clic`,.14,n,G(.6,1.4)),()=>this.grain(.1,n,`metal`,.3,G(700,2600)))}silence(){this.fond?.gain.setTargetAtTime(0,this.c.currentTime,.1)}async voix(e){if(!this.c)return;this.V??={};try{this.V[e]??=await fetch(`./a/s/voix-${e}.ogg`).then(e=>e.arrayBuffer()).then(e=>this.c.decodeAudioData(e))}catch{return}let t=this.c,n=t.currentTime+.12,r=t.createBufferSource(),i=t.createGain(),a=(e,n,r=0,i=.8)=>{let a=t.createBiquadFilter();return a.type=e,a.frequency.value=n,a.gain.value=r,a.Q.value=i,a},o=(e,n,r=0)=>{let i=t.createDelay(1),a=t.createGain();if(i.delayTime.value=e,a.gain.value=n,i.connect(a),r){let e=t.createGain();e.gain.value=r,i.connect(e).connect(i)}return[i,a]},s=(e,r,i,a)=>{let o=t.createOscillator(),s=t.createGain();o.type=e,o.frequency.value=r,s.gain.value=i,o.connect(s).connect(a),o.start(n),o.stop(n+7)};r.buffer=this.V[e];let c=r,{rate:l=1,gain:u=1.15}=K[e].ter.voix({c:t,s:r,F:a,ret:o,osc:s,ch:(...e)=>{for(let t of e)c.connect(t),c=t},plus:(e,t,n)=>{let[r,a]=o(e,t,n);c.connect(r),a.connect(i)},sor:i})||{};r.playbackRate.value=l,c.connect(i),i.gain.value=u,i.connect(this.dir);let d=t.createGain();d.gain.value=.5,i.connect(d).connect(this.vaste),r.start(n);let f=r.buffer.duration/l;this.g.gain.setTargetAtTime(this.vol*.5,n,.08),this.g.gain.setTargetAtTime(this.vol,n+f,.3)}bip(e,t){t?(this.corps(.35,e,1500,480,.12,`triangle`,.4),this.grain(.6,e,`cran`,.25,2600)):yy(()=>this.joue(`grince`,1.3,e,G(.9,1.5)),()=>this.joue(`pieces`,1.2,e,G(.7,1.1)),()=>{for(let t=0;t<4;t++)this.joue(`metalP`,.8,e,G(.7,1.6),{dans:t*G(.05,.16)})},()=>{this.grain(1.2,e,`metal`,.5,G(400,1500)),this.grain(.8,e,`crepite`,.4,2400)},()=>this.joue(`rebut`,.8,e,G(.7,1.2)))}fin(e){this.nb++,e.onended=()=>this.nb--}souffle(e,t,n,r,i,a=1,o=`bandpass`,s=.005){if(!this.pret())return;let c=this.c,l=c.currentTime,u=c.createBufferSource();u.buffer=this.bruit,u.loop=!0;let d=c.createBiquadFilter(),f=G(.85,1.18);d.type=o,d.Q.value=a*G(.7,1.4),d.frequency.setValueAtTime(n*f,l),d.frequency.exponentialRampToValueAtTime(Math.max(30,r*f),l+i);let p=c.createGain();p.gain.setValueAtTime(0,l),p.gain.linearRampToValueAtTime(1,l+s),p.gain.exponentialRampToValueAtTime(.001,l+i),u.connect(d).connect(p).connect(this.sortie(e,t)),this.fin(u),u.start(l,G(0,1.5)),u.stop(l+i+.02)}corps(e,t,n,r,i,a=`sine`,o=0){if(!this.pret())return;let s=this.c,c=s.currentTime,l=s.createOscillator(),u=G(.86,1.16);l.type=a,l.frequency.setValueAtTime(n*u,c),l.frequency.exponentialRampToValueAtTime(Math.max(18,r*u),c+i);let d=s.createGain();if(d.gain.setValueAtTime(1,c),d.gain.exponentialRampToValueAtTime(.001,c+i),o){let e=s.createOscillator(),t=s.createGain();e.type=`square`,e.frequency.value=G(40,170),t.gain.value=n*o,e.connect(t).connect(l.frequency),e.start(c),e.stop(c+i)}l.connect(d).connect(this.sortie(e,t)),this.fin(l),l.start(c),l.stop(c+i+.02)}jet(e,t,n){if(!this.c)return;this.J??=new Map;let r=this.J.get(e);if(t&&!r&&this.J.size<4){let t=this.c.createBufferSource();t.buffer=this.bruit,t.loop=!0;let n=this.c.createBiquadFilter();n.type=`bandpass`,n.frequency.value=G(500,800),n.Q.value=.7;let i=this.c.createGain();i.gain.value=0;let a=this.sortie(.32,null);t.connect(n).connect(i).connect(a),t.start(0,G(0,1)),r={s:t,f:n,g:i},this.J.set(e,r)}if(!r)return;let i=n?Math.hypot(n.x-this.or.x,n.y-this.or.y,n.z-this.or.z):0;r.g.gain.setTargetAtTime(t?1/(1+(i/5)**1.7):0,this.c.currentTime,.05),r.f.frequency.setTargetAtTime(G(480,1e3),this.c.currentTime,.08),t?r.fin=0:(r.fin=(r.fin||0)+1,r.fin>20&&(r.s.stop(),this.J.delete(e)))}tir(e,t,n){let r=n?.5:.75,i=K[e].tir;i.sonAvant?.(this,r,t),this.grain(r*G(.35,.7),t,Math.random()<.3?vy([`blanc`,`crepite`,`cran`,`metal`]):i.matiere[0],G(.06,.16),i.matiere[1],{g:4}),i.son?.(this,r,t)}impact(e){let t={metal:`metalP`,plast:`plaqueP`,bois:`bois`,tissu:`mou`,tapis:`mou`,verre:`verreP`,gemme:`verreP`,pierre:`pierre`,mur:`pierre`,carton:`plaqueP`,bouclier:`plaqueL`}[e.k]||`plaqueP`;e.sur??this.joue(t,e.k===`mur`?.16:.3,e,G(1,1.5));let n=c3[e.type];n.sonAvant?.(this,e),Math.random()<.6&&this.grain(e.sur==null?.2:.32,e,vy([`crepite`,`blanc`,`metal`,`cran`]),G(.05,.16),G(900,5e3),{g:4}),n.son?.(this,e)}touche(e,t,n){t?(this.joue(`metalM`,.5,null,.8),this.corps(.5,null,150,50,.12)):n?this.joue(`plaqueP`,e.fort?.7:.4,null,G(1.2,1.6)):this.joue(`metalP`,.4,e),f3[e.src]?.son?.(this,e)}pas(e,t,n){Math.random()<.5&&this.grain(n?.05:.13,n?null:t,e===`tapis`||e===`tissu`?`brun`:vy([`crepite`,`metal`]),.06,G(500,2400),{g:2}),this.joue(e===`tapis`||e===`tissu`?`pasT`:e===`bois`?`pasB`:`pasP`,n?.16:.4,n?null:t,G(.9,1.2)),Math.random()<.6&&this.joue(`metalP`,n?.035:.1,n?null:t,G(.6,.9))}tech(e,t,n){let r=n?null:t;if(s3[e]?.sonAvant?.(this,t,r),this.grain(G(.25,.5),r,vy([`blanc`,`brun`,`crepite`,`cran`,`metal`]),G(.12,.35),G(300,4500)),e===`geste`)for(let e=0;e<3;e++)this.joue(`metalP`,.3,r,G(1,1.8),{dans:e*G(.09,.2)});else e===`tape`?(this.souffle(.5,r,500,2200,.16,1),this.joue(`air`,.5,r,1.2)):e===`sonar`?(this.corps(.7,r,900,180,.7,`sine`,.15),this.souffle(.6,r,300,5200,.9,3)):(e===`esquive`&&(this.souffle(.7,r,400,2600,.22,.9),this.joue(`air`,.5,r,1.3)),s3[e]?.son?.(this,t,r))}zone(e){l3[e.y0]?.son?.(this,e)}territoire(e){this.voix(e),this.grain(.8,null,`brun`,1.4,140,{g:14}),this.grain(.4,null,vy([`crepite`,`cran`,`metal`]),.9,G(1200,5e3),{dans:.4,g:16}),this.corps(1.1,null,48,26,2.4,`sine`,.15),this.souffle(.9,null,90,3600,1.1,.7,`bandpass`,.9),this.souffle(.7,null,6e3,70,2.2,.5,`lowpass`,.5),this.joue(`plaqueL`,1,null,.35),this.joue(`verre`,.7,null,.4,{dans:.5}),this.joue(`metalL`,.9,null,.4,{dans:.55}),K[e].ter.son?.(this)}mort(e){this.grain(1,e,vy([`cran`,`crepite`,`metal`]),.5,G(500,2600),{g:14}),this.joue(`rebut`,.4,e,G(.6,1.1)),this.joue(vy([`pot`,`pieces`,`etain`]),.7,e,G(.7,1.2),{dans:G(.2,.4)}),this.corps(1,e,180,22,.6),this.souffle(.9,e,3e3,90,.6,.5,`lowpass`);for(let t=0;t<6;t++)this.joue(t%2?`metalM`:`metalP`,.5,e,G(.6,1.3),{dans:t*G(.04,.14)})}},d5=`modulepreload`,f5={},p5={},m5=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},h5=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return m5(f5,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?p5[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:d5,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete p5[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(p5[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},g5=`territoire-salon-`,_5=`ABCDEFGHJKLMNPQRSTUVWXYZ`,v5=()=>[...crypto.getRandomValues(new Uint32Array(5))].map(e=>_5[e%24]).join(``),y5=e=>String(e||``).toUpperCase().replace(/[^A-Z]/g,``).slice(0,5),b5=e=>String(e||``).replace(/[^\p{L}\p{N} _.-]/gu,``).trim().slice(0,14)||`Robot`,x5=class{constructor(e){this.on=e,this.links=[],this.role=null}async peer(e){let{Peer:t}=await h5(async()=>{let{Peer:e}=await import(`./bundler-CXrpJKHY.js`);return{Peer:e}},[],import.meta.url);if(this.closed)throw Error(`annulé`);return new Promise((n,r)=>{let i=this.p=e?new t(e,{debug:0}):new t({debug:0}),a=setTimeout(()=>r(Error(`lent`)),12e3);i.on(`open`,()=>{clearTimeout(a),n(i)}),i.on(`error`,e=>{clearTimeout(a),r(e),this.onErr?.(e)}),i.on(`disconnected`,()=>{this.closed||setTimeout(()=>{!this.closed&&!i.destroyed&&i.disconnected&&i.reconnect()},1500)})})}async host(){this.role=`host`;for(let e=0;;e++){this.code=v5();try{await this.peer(g5+this.code);break}catch(t){if(t.type!==`unavailable-id`||e>3)throw t;this.p.destroy()}}return this.p.on(`connection`,e=>this.wire(e)),this.beat(),this.code}async join(e,t){this.role=`guest`,this.code=y5(e);let n=await this.peer();return new Promise((e,r)=>{let i=setTimeout(()=>r(Error(`lent`)),15e3);this.onErr=e=>{clearTimeout(i),r(e)};let a=n.connect(g5+this.code,{reliable:!0,serialization:`raw`});this.wire(a,()=>{clearTimeout(i),this.send({t:`hi`,v:3,...t}),this.beat(),e()})})}wire(e,t){let n={c:e,seen:performance.now(),id:null};this.role===`guest`&&(this.links=[n]);let r=e=>{if(n.seen=performance.now(),typeof e!=`string`||e.length>6e4)return;let t;try{t=JSON.parse(e)}catch{return}if(t&&typeof t==`object`){if(t.t===`bye`)return this.drop(n);t.t!==`ping`&&this.on.msg(n,t)}};e.on(`open`,()=>{try{let t=e.peerConnection.createDataChannel(`vite`,{negotiated:!0,id:77,ordered:!1,maxRetransmits:0});t.onmessage=e=>r(e.data),n.f=t}catch{}this.role===`host`&&this.links.push(n),t?.()}),e.on(`data`,r),e.on(`close`,()=>this.drop(n)),e.on(`error`,()=>this.drop(n))}drop(e){if(!e.gone){e.gone=!0,this.links=this.links.filter(t=>t!==e);try{e.c.close()}catch{}this.closed||this.on.left(e)}}beat(){this.tm=setInterval(()=>{let e=performance.now();if(e-(this.lb||e)>6e3)for(let t of this.links)t.seen=e;this.lb=e,this.send({t:`ping`});for(let t of[...this.links])e-t.seen>12e3&&this.drop(t)},1500)}send(e,t){let n=JSON.stringify(e);for(let e of t?[t]:this.links)if(e.c.open)try{e.c.send(n)}catch{}}fast(e){let t=JSON.stringify(e);for(let e of this.links)try{e.f?.readyState===`open`?e.f.bufferedAmount<6e4&&e.f.send(t):e.c.open&&!(e.lent=((e.lent||0)+1)%2)&&e.c.send(t)}catch{}}close(){this.closed||(this.send({t:`bye`}),this.closed=!0,clearInterval(this.tm),setTimeout(()=>this.p?.destroy(),250))}},S5={sonar:`<path d="M12 21v-8M8.5 9.5a5 5 0 0 1 7 0M5.5 6.5a9.2 9.2 0 0 1 13 0"/><circle cx="12" cy="13" r="1.5"/>`,leurre:`<path d="M4 9v6h4l5 4V5L8 9zM17 8.5c2 2 2 5 0 7M20 6c3.5 3.5 3.5 8.5 0 12"/>`,territoire:`<path d="M2.5 19a9.5 9.5 0 0 1 19 0zM12 9.5V19M6.5 11.5 9 19M17.5 11.5 15 19M12 5V2M5 7 3.5 5M19 7l1.5-2"/>`,jouer:`<path d="M7 4v16l13-8z"/>`,salon:`<circle cx="12" cy="12" r="3"/><path d="M12 9V3M12 21v-6M9.5 13.5 4 17M14.5 13.5 20 17"/><path d="M10 3h4M10 21h4M3 15l2 4M21 15l-2 4"/>`,rejoindre:`<path d="M10 4H20v16H10M3 12h11M10.5 8.5 14 12l-3.5 3.5"/>`,reglages:`<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/>`,commandes:`<path d="M7 7h10a5 5 0 0 1 5 5.5c0 5-4 6-5.5 2.5h-9C6 18.5 2 17.5 2 12.5A5 5 0 0 1 7 7zM7 10v4M5 12h4M16 11h.01M18.5 13h.01"/>`,voix:`<path d="M4 9v6h4l5 4V5L8 9zM17 8.5c2 2 2 5 0 7"/>`,oeil:`<path d="M2 12c5-8 15-8 20 0-5 8-15 8-20 0z"/><circle cx="12" cy="12" r="3"/>`};for(let e in K)for(let[t,n]of Object.entries(K[e].icones))S5[t===`tir`?`tir_`+e:t]=n;function C5(e){let t=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);return t.setAttribute(`viewBox`,`0 0 24 24`),t.setAttribute(`class`,`ico`),t.setAttribute(`aria-hidden`,`true`),t.innerHTML=S5[e]||S5.territoire,t}var q=e=>document.getElementById(e),w5=Math.hypot,T5=(e,t,n)=>e<t?t:e>n?n:e,J=(e,t,n)=>{let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r},E5=new URLSearchParams(location.search),e7=matchMedia(`(pointer:coarse)`).matches||E5.has(`tact`),Y={};try{Y=JSON.parse(localStorage.territoire||`{}`)}catch{}Y={nom:``,perso:a3[0],q:-1,vol:80,sens:100,vibre:1,nb:3,niv:0,but:12,mode:`solo`,role:`hasard`,orient:``,...Y};var t7=()=>{try{localStorage.territoire=JSON.stringify(Y)}catch{}};K[Y.perso]||(Y.perso=a3[0]);var n7=E5.has(`q`)?+E5.get(`q`):Y.q<0?e7?(navigator.deviceMemory||4)<=3?0:1:2:Y.q,r7=()=>function(e,t){let n=innerWidth,r=innerHeight,i=n<r?`portrait`:`paysage`,a=document.body,o=a.style;lx.pivot=!(!t||e!==`portrait`&&e!==`paysage`||e===i),lx.w=lx.pivot?r:n,lx.h=lx.pivot?n:r,lx.portrait=lx.w<lx.h,o.width=lx.pivot?lx.w+`px`:``,o.height=lx.pivot?lx.h+`px`:``,o.transform=lx.pivot?`translate(${n}px,0) rotate(90deg)`:``;for(let[e,t]of[[`pivot`,lx.pivot],[`portrait`,lx.portrait],[`etroit`,lx.w<=760],[`court`,lx.h<=480]])a.classList.toggle(e,t)}(Y.orient,e7);r7();var X=new s5(q(`c`),n7),i7=new u5;i7.vol=Y.vol/100;var Z=null,a7=1,o7=`menu`,Q=null,s7=null,c7=0,l7=0,u7=[],d7=!1,f7=!1;document.body.classList.toggle(`tact`,e7),!e7&&Y.q<0&&(Y.q=-1);var p7=0,m7=(e,t,n)=>(e.lang=t.ar?`ar`:t.tr?`tr`:`ja`,e.dir=t.ar?`rtl`:`ltr`,e.textContent=n?t.jp:(t.ar?`توسيع المجال · `:t.tr?`Alan genişletme · `:`領域展開・`)+t.jp,e);function h7(e){let t=K[Y.perso],n=q(`fiche`),r=t.ter;document.documentElement.style.setProperty(`--e`,t.e);let i=J(`div`,`tete`),a=J(`div`,`stats`);i.append(J(`h2`,``,t.n),J(`p`,`ti`,t.titre));for(let[e,n,r]of[[`Vie`,(t.hp-70)/75,t.hp],[`Vitesse`,(t.vit-.85)/.25,``]]){let t=J(`div`,`stat`),i=J(`i`),o=J(`u`);o.style.transform=`scaleX(${T5(n,.08,1)})`,i.append(o),t.append(J(`span`,``,e),i,J(`b`,``,String(r))),a.append(t)}i.append(a);let o=J(`div`,`techs`),s=J(`p`,`desc`),c=[[C5(`tir_`+Y.perso),t.tir.n,t.tir.d,`Tir`],[C5(t.a1.i),t.a1.n,t.a1.d,`Technique 1`],[C5(t.a2.i),t.a2.n,t.a2.d,`Technique 2`],[C5(`territoire`),r.n,r.d+` `+r.contre,`Territoire`]],l=e=>{p7=e,[...o.children].forEach((t,n)=>t.setAttribute(`aria-pressed`,e===n)),s.replaceChildren(J(`b`,``,c[e][1]),J(`span`,``,c[e][2]))};c.forEach(([e,t,n,i],a)=>{let s=J(a===3?`button`:`div`,`tech`+(a===3?` ter`:``)),c=J(`span`,`case`),u=J(`span`,`txt`);if(c.append(e),u.append(J(`small`,``,i),J(`b`,``,t)),a===3){u.append(m7(J(`i`,`natif`),r,1),J(`span`,``,r.d),J(`em`,``,r.contre));let e=J(`span`,`voir`);e.append(C5(`oeil`),`Voir et écouter`),u.append(e)}else u.append(J(`span`,``,n));s.append(c,u),s.onclick=()=>{l(a),a===3&&function(){let e=bC.J.get(`v`);if(!e||q(`menu`).hidden||bC.ter)return;i7.reveille().then?.(()=>i7.territoire(e.kind));let t=K[e.kind].ter.apercu?.(e)||null;bC.ter={kind:e.kind,x:e.x,y:e.y,z:e.z,r:13.5,t:0,m:t},e.an=`ter`,e.anT=0,xC=-2,X.secoue(.5),X.ab=1,ES(X.fx,{x:e.x,y:e.y,z:e.z},e.kind,K[e.kind].e)}()},o.append(s)}),n.replaceChildren(i,o,s),l(p7),e&&(n.classList.remove(`entre`),n.offsetWidth,n.classList.add(`entre`));for(let t of q(`persos`).children){let n=t.dataset.p===Y.perso;if(t.setAttribute(`aria-checked`,n),n&&!q(`menu`).hidden){let n=q(`persos`);n.scrollTo?.({left:t.offsetLeft-n.clientWidth/2+t.offsetWidth/2,behavior:e?`smooth`:`auto`})}}_7()}var g7=[[`Tranquille`,`Ils visent mal, frappent doucement et t'attaquent un par un.`],[`Normal`,`Ils se défendent bien, sans s'acharner sur toi.`],[`Costaud`,`Ils esquivent et utilisent toutes leurs techniques.`],[`Redoutable`,`Ils ne pardonnent rien. Pour les meilleurs.`]];function _7(){let e={solo:`Chacun pour soi`,equipes:`Équipes`,cache:`Cache-cache`}[Y.mode]||`Chacun pour soi`,t=Math.max(1,Y.nb);q(`resume`).textContent=`${e}, contre ${t} robot${t>1?`s`:``}`,q(`nivt`).textContent=`Niveau : `+g7[Y.niv][0],q(`nivd`).textContent=g7[Y.niv][1],[...document.querySelector(`.crans`).children].forEach((e,t)=>{e.setAttribute(`aria-checked`,t===Y.niv),e.classList.toggle(`plein`,t<=Y.niv)})}Y.niv=T5(Y.niv|0,0,3),g7.forEach(([e],t)=>{let n=J(`button`);n.role=`radio`,n.ariaLabel=n.title=e,n.append(J(`i`)),n.onclick=()=>{i7.reveille(),i7.joue(`clic`,.5),Y.niv=t,t7(),_7()},document.querySelector(`.crans`).append(n)});for(let[e,t]of[[`bsolo`,`jouer`],[`bcree`,`salon`],[`brejoint`,`rejoindre`],[`baide`,`commandes`],[`bopt`,`reglages`]])q(e).prepend(C5(t));var v7=0;function y7(e){let t=e!==Y.perso;Y.perso=e,t7(),t&&(bC.ter=null,SC=1),h7(t),clearTimeout(v7),v7=setTimeout(()=>X.prepare([e]),500),Q&&o7===`salon`&&d9()}for(let e of a3){let t=J(`button`),n=J(`img`);n.src=`./a/p/${e}.webp`,n.alt=``,n.draggable=!1,t.dataset.p=e,t.role=`radio`,t.title=K[e].titre,t.style.setProperty(`--k`,K[e].e),t.append(n,J(`span`,``,K[e].n)),t.onclick=()=>{i7.reveille(),i7.joue(`clic`,.5),y7(e)},q(`persos`).append(t)}q(`nom`).value=Y.nom,q(`nom`).placeholder=`Robot`,q(`nom`).onchange=()=>{Y.nom=b5(q(`nom`).value),q(`nom`).value=Y.nom,t7(),Q&&o7===`salon`&&d9()};var b7=null;function x7(e,t,n=null){q(`contenu`).replaceChildren(J(`h2`,``,e),...t),q(`tiroir`).hidden=!1,b7=n}function S7(){q(`tiroir`).hidden=!0;let e=b7;b7=null,e?.(),_7()}document.querySelector(`.fermer`).onclick=S7;function C7(e,t,n,r,i){let a=J(`div`,`rang`),o=J(`div`);o.append(J(`span`,``,e)),t&&o.append(J(`p`,``,t));let s=J(`div`,`choix`);for(let[e,t]of n){let n=J(`button`,``,t);n.setAttribute(`aria-pressed`,e===r),n.onclick=()=>{for(let e of s.children)e.setAttribute(`aria-pressed`,e===n);i(e),t7()},s.append(n)}return a.append(o,s),a}var w7=(e,t,n=`ok`)=>{let r=J(`button`,n,e);return r.onclick=t,r},T7=e=>C7(`Ton rôle`,``,[[`cache`,`Me cacher`],[`cherche`,`Chercher`],[`hasard`,`Au hasard`]],Y.role,t=>{Y.role=t,e?.()}),E7=e=>{let t=Y.mode===`cache`;return[C7(`Mode`,t?`Vingt secondes pour se cacher, puis deux minutes et demie de recherche. Un robot trouvé devient chercheur.`:``,[[`solo`,`Chacun pour soi`],[`equipes`,`Équipes`],[`cache`,`Cache-cache`]],Y.mode,t=>{Y.mode=t,t7(),f9(),e?.()}),t&&T7(()=>{Q&&d9()}),C7(`Robots ajoutés`,``,[0,1,2,3,4,5,7].map(e=>[e,String(e)]),Y.nb,e=>{Y.nb=e,f9()}),(()=>{let e=C7(`Leur niveau`,g7[Y.niv][1],g7.map((e,t)=>[t,e[0]]),Y.niv,t=>{Y.niv=t,e.querySelector(`p`).textContent=g7[t][1],_7()});return e.classList.add(`large`),e})(),!t&&C7(`Victoire à`,`ou le meilleur score après 6 minutes`,[6,12,20].map(e=>[e,e+` éliminations`]),Y.but,e=>{Y.but=e,f9()})].filter(Boolean)};function e9(){Y.nb<1&&(Y.nb=3),x7(`Contre des robots`,[...E7(e9),w7(`Lancer la partie`,()=>{Y.nb<1&&(Y.nb=1),q(`tiroir`).hidden=!0,w9()})])}function t9(e){Y.orient=e,t7(),r7(),X.c&&X.taille(),document.fullscreenElement&&dx(e)}function n9(e=[]){let t=(e,t,n,r,i)=>{let a=J(`label`,`rang`);a.append(J(`span`,``,e));let o=J(`input`);return o.type=`range`,o.min=n,o.max=r,o.value=Y[t],o.oninput=()=>{Y[t]=+o.value,t7(),i?.()},a.append(o),a},n=o7===`jeu`;x7(n?`Pause`:`Réglages`,[C7(`Détails`,n?`Se change depuis le menu`:`La page se recharge pour appliquer`,[[-1,`Auto`],...a5.map((e,t)=>[t,e.n])],Y.q,e=>{Y.q=e,t7(),n||location.reload()}),t(`Bruitages`,`vol`,0,100,()=>i7.regle(Y.vol/100)),t(`Sensibilité`,`sens`,30,220),...e7?[C7(`Sens du téléphone`,``,[[`portrait`,`Portrait`],[`paysage`,`Paysage`],[`auto`,`Auto`]],Y.orient||`auto`,t9),C7(`Vibrations`,``,[[1,`Oui`],[0,`Non`]],Y.vibre,e=>{Y.vibre=e})]:[],...e],n?i9:null)}function r9(){o7!==`jeu`||f7||(f7=!0,aS(),n9([w7(`Reprendre`,S7),w7(`Quitter la partie`,()=>{b7=null,q(`tiroir`).hidden=!0,f7=!1,tS()},`sec`)]))}function i9(){f7=!1,iS()}q(`bsolo`).onclick=e9,q(`baide`).onclick=()=>{let e=J(`dl`,`cmd`);for(let[t,n]of e7?[[`Pouce gauche`,`se déplacer`],[`Pouce droit`,`viser`],[`Bouton viseur`,`tirer ; tu peux glisser dessus pour viser en même temps`],[`Flèche haut`,`sauter ; maintenir pour voler, tant que la barre bleue tient`],[`Double flèche`,`esquiver`],[`Flèches vers le centre`,`te replier, pour passer sous le lit`],[`Les deux ronds nommés`,`tes techniques`],[`Territoire`,`quand la jauge est pleine`]]:[[`ZQSD`,`se déplacer`],[`Souris`,`viser, clic gauche pour tirer`],[`Espace`,`sauter ; maintenir pour voler, tant que la barre bleue tient`],[`Maj`,`esquiver`],[`C`,`te replier, pour passer sous le lit`],[`G`,`faire un geste`],[`Clic droit ou A`,`première technique`],[`E`,`deuxième technique`],[`R`,`extension du territoire, jauge pleine`],[`Tab`,`scores`],[`Échap`,`pause`]])e.append(J(`dt`,``,t),J(`dd`,``,n));x7(`Commandes`,[e,J(`p`,`note`,`Les piles à bande verte rendent 40 points de vie. On entre dans les tiroirs par leurs encoches : approche-toi, ton robot se replie tout seul.`)])},q(`bopt`).onclick=()=>n9(),q(`pause`).onclick=r9;var a9=e=>{let t=q(`st`);t&&(t.textContent=e)},o9=e=>e?.message===`lent`?`Pas de réponse. Le réseau est lent ou bloqué : réessaie, ou change de réseau.`:e?.type===`peer-unavailable`?`Aucun salon avec ce code. Vérifie les lettres, et que l'hôte a gardé la page ouverte.`:`La connexion a échoué. Réessaie dans un instant.`,s9={msg:(e,t)=>function(e,t){if(Q.role===`host`){if(t.t===`hi`&&!e.id){if(t.v!==3){Q.send({t:`non`,r:`version`},e);return}if(u7.length>=8){Q.send({t:`non`,r:`plein`},e);return}e.id=m9++;let n=+(u7.filter(e=>e.eq).length*2<u7.length),r={id:e.id,nom:b5(t.nom),kind:h9(t.kind),eq:n,role:_9(t.role)};if(u7.push(r),Q.send({t:`toi`,id:e.id},e),Z&&o7===`jeu`){let t=Z.ajoute(r.id,r.kind,r.nom,{eq:Z.mode===`cache`?1:r.eq,own:!1,nv:0});Q.send({t:`plus`,j:y9(t)}),Q.send(x9(),e),CS(r.nom+` arrive`)}else f9();return}let n=u7.find(t=>t.id===e.id);if(!n)return;if(t.t===`moi`&&(n.nom=b5(t.nom),n.kind=h9(t.kind),n.role=_9(t.role),f9()),t.t===`eq`&&(n.eq=1-n.eq,f9()),t.t===`i`&&Z){let n=Z.J.get(e.id);if(!n||!Array.isArray(t.p)||(t.nv|0)!=(n.nv|0)||n.sq&&t.q<=n.sq&&n.sq-t.q<1e3)return;n.sq=t.q;let r=t.p.map(g9);if(n.mort)return;n.net={x:r[0],y:r[1],z:r[2],vx:T5(r[3],-40,40),vy:T5(r[4],-40,40),vz:T5(r[5],-40,40),t:0},w5(n.x-r[0],n.y-r[1],n.z-r[2])>3&&(n.x=r[0],n.y=r[1],n.z=r[2]),n.vol=T5(r[8],0,100);let i=n.inp;i.yaw=r[6],i.pitch=T5(r[7],-1.55,1.55),i.tir=!!(t.f&1),n.ground=!!(t.f&2),n.jet=!!(t.f&4),i.pl=n.pl=!!(t.f&8),i.mx=g9(t.mx),i.mz=g9(t.mz),v9.forEach((e,n)=>{i[e]=g9(t.n?.[n])})}}else if(t.t===`toi`)a7=t.id;else if(t.t===`non`){let e=t.r;o7=`menu`,Q.close(),Q=null,x7(`Salon`,[J(`p`,``,e===`plein`?`Ce salon est complet.`:`Vous n'avez pas la même version du jeu. Rechargez la page tous les deux.`)])}else if(t.t===`salon`)u7=t.L,o7===`jeu`&&(Z=null,eS(!1),aS()),o7=`salon`,p9(t.o);else if(t.t===`go`){q(`tiroir`).hidden=!0,b7=null,C9({auth:!1,mode:t.mode,but:t.but,duree:t.duree,t:t.T});for(let e of t.J)b9(e);t.piles.forEach((e,t)=>{Z.piles[t].t=e}),t.ter&&(Z.ter=t.ter),T9()}else if(Z){if(t.t===`e`)for(let e of t.e)Z.recoit(e);else if(t.t===`plus`)t.j[0]!==a7&&(b9(t.j),CS(t.j[1]+` arrive`));else if(t.t===`part`){let e=Z.J.get(t.id);e&&CS(e.nom+` est parti`),Z.J.delete(t.id)}else if(t.t===`s`){if(Z.sq&&t.q<=Z.sq)return;Z.sq=t.q,Math.abs(Z.t-t.T)>.4&&(Z.t=t.T);for(let e of t.J){let t=Z.J.get(e[0]);if(t){if(t.k=e[13],t.d=e[14],t.jauge=e[10],t.mort||(t.hp=e[9]),t.id===a7)for(let[n,r]of[[`c1`,e[11]],[`c2`,e[12]]])Math.abs(t[n]-r)>.5&&(t[n]=r);else t.net={x:e[1],y:e[2],z:e[3],vx:e[4],vy:e[5],vz:e[6],t:0},t.yawN=e[7],t.pitch=e[8],t.ground=!!(e[15]&1),t.jet=!!(e[15]&2),t.pl=!!(e[15]&8),t.cf=e[15]&4?.1:-2,w5(t.x-e[1],t.y-e[2],t.z-e[3])>4&&(t.x=e[1],t.y=e[2],t.z=e[3])}}}}}(e,t),left:e=>function(e){if(Q?.role===`guest`){let e=o7;o7=`menu`,Q.close(),Q=null,e===`jeu`&&tS(),x7(`Salon fermé`,[J(`p`,``,`La connexion avec l'hôte est coupée.`)]);return}let t=u7.find(t=>t.id===e.id);u7=u7.filter(t=>t.id!==e.id),Z&&e.id&&(Z.J.delete(e.id),Q.send({t:`part`,id:e.id}),t&&CS(t.nom+` est parti`)),f9()}(e)};q(`bcree`).onclick=async()=>{i7.reveille(),x7(`Ouverture du salon…`,[J(`p`,`note`,`On prépare le code.`)],()=>u9());let e=Q=new x5(s9);try{if(await e.host(),Q!==e)return;o7=`salon`,a7=1,u7=[{id:1,nom:b5(Y.nom),kind:Y.perso,eq:0,role:Y.role}],p9()}catch(t){if(Q!==e)return;u9(),x7(`Salon`,[J(`p`,``,o9(t))])}},q(`brejoint`).onclick=()=>c9(``);function c9(e){let t=J(`input`,`champ`);t.placeholder=`CODE`,t.value=e,t.maxLength=5,t.autocapitalize=`characters`,t.style.cssText=`width:100%;font-size:30px;text-align:center;letter-spacing:.2em`,t.oninput=()=>{t.value=y5(t.value)};let n=J(`p`,`note`,`Demande le code de cinq lettres à l'ami qui a créé le salon.`);n.id=`st`,t.onkeydown=e=>{e.key===`Enter`&&l9(t.value)},x7(`Rejoindre un ami`,[t,n,w7(`Entrer`,()=>l9(t.value))],()=>u9())}async function l9(e){if(y5(e).length!==5)return a9(`Il faut cinq lettres.`);i7.reveille(),a9(`Connexion…`),Q?.close();let t=Q=new x5(s9);try{if(await t.join(e,{nom:b5(Y.nom),kind:Y.perso,role:Y.role}),Q!==t)return;o7=`salon`}catch(e){if(Q!==t)return;Q.close(),Q=null,a9(o9(e))}}function u9(){o7!==`jeu`&&(Q?.close(),Q=null,o7=`menu`,u7=[])}function d9(){if(Q.role===`host`){let e=u7.find(e=>e.id===1);e.nom=b5(Y.nom),e.kind=Y.perso,e.role=Y.role,f9()}else Q.send({t:`moi`,nom:Y.nom,kind:Y.perso,role:Y.role})}function f9(){Q?.role===`host`&&o7===`salon`&&(Q.send({t:`salon`,L:u7,o:{mode:Y.mode,nb:Y.nb,but:Y.but}}),p9())}function p9(e=Y){let t=Q.role===`host`,n=J(`ul`,`jliste`);for(let t of u7){let r=J(`li`,``,t.nom+(t.id===a7?` (toi)`:``));r.style.setProperty(`--k`,K[t.kind].e),r.append(J(`small`,``,K[t.kind].n+(e.mode===`equipes`?`, équipe `+(t.eq?`rouge`:`bleue`):e.mode===`cache`&&{cache:`, veut se cacher`,cherche:`, veut chercher`}[t.role]||``))),n.append(r)}let r=J(`div`,`choix`);for(let e of a3){let t=J(`button`,``,K[e].n);t.setAttribute(`aria-pressed`,e===Y.perso),t.onclick=()=>y7(e),r.append(t)}let i=[J(`div`,`code`,Q.code)],a=location.origin+location.pathname+`?salon=`+Q.code;t&&i.push(w7(`Copier le lien pour tes amis`,async e=>{try{e7&&navigator.share?await navigator.share({title:`Territoire`,url:a}):(await navigator.clipboard.writeText(a),e.target.textContent=`Lien copié`)}catch{}},`sec`)),i.push(n,J(`p`,`note`,`Ton robot`),r),e.mode===`equipes`&&i.push(w7(`Changer d'équipe`,()=>{if(t){let e=u7[0];e.eq=1-e.eq,f9()}else Q.send({t:`eq`})},`sec`)),t?i.push(...E7(),w7(`Lancer la partie`,()=>{q(`tiroir`).hidden=!0,b7=null,w9()})):i.push(...e.mode===`cache`?[T7(d9)]:[],J(`p`,`note`,`L'hôte lance la partie quand tout le monde est prêt.`));let o=document.querySelector(`.feuille`).scrollTop;x7(t?`Ton salon`:`Salon`,i,u9),document.querySelector(`.feuille`).scrollTop=o}var m9=2,h9=e=>K[e]&&Object.hasOwn(K,e)?e:a3[0],g9=e=>Number.isFinite(e)?e:0,_9=e=>e===`cache`||e===`cherche`?e:`hasard`,v9=[`n1`,`n2`,`ne`,`nt`,`np`,`ng`],y9=e=>[e.id,e.nom,e.kind,e.eq,e.x,e.y,e.z,e.hp,e.k,e.d,e.mort,e.nv|0],b9=e=>{let t=Z.ajoute(e[0],h9(e[2]),b5(e[1]),{eq:+!!e[3],own:e[0]===a7});return Z.pose(t,e[4],e[5],e[6]),t.hp=e[7],t.k=e[8],t.d=e[9],t.mort=e[10],t.nv=e[11],t},x9=()=>({t:`go`,mode:Z.mode,but:Z.but,duree:Z.duree,T:Z.t,J:[...Z.J.values()].map(y9),piles:Z.piles.map(e=>e.t),ter:Z.ter}),S9=[`Rivet`,`Boulon`,`Engrenage`,`Turbine`,`Clavette`,`Poulie`,`Cardan`];function C9(e){Z=new y3(e),setTimeout(()=>Z&&X.prepare(new Set([...Z.J.values()].map(e=>e.kind))),400),Z.moi=a7,s7=null,l7=c7=0,q(`fil`).replaceChildren(),q(`tab`).hidden=!0;for(let e of X.rob.values())X.s.remove(e.g);X.rob.clear()}function w9(){let e=Q?u7:[{id:1,nom:b5(Y.nom||`Toi`),kind:Y.perso,eq:0,role:Y.role}],t=Y.mode===`cache`;a7=1,C9({auth:!0,mode:Y.mode,but:Y.but});let n=a3.filter(t=>!e.some(e=>e.kind===t)),r=Math.min(Math.max(Y.nb,e.length>1?0:1),8-e.length),i=e.length+r,a=t?[...e.map(e=>e.role),...Array(r).fill(`hasard`)].map((e,t)=>[(e===`cherche`?0:e===`cache`?2:1)+Math.random()*.9,t]).sort((e,t)=>e[0]-t[0]).slice(0,Math.max(1,Math.round(i/4))).map(e=>e[1]):[];e.forEach((e,n)=>Z.ajoute(e.id,e.kind,e.nom,{eq:t?+a.includes(n):e.eq,own:e.id===1,nv:0}));for(let i=0;i<r;i++){let r=[0,0];for(let e of Z.J.values())r[e.eq]++;Z.ajoute(100+i,n.length?n.splice(Math.random()*n.length|0,1)[0]:a3[Math.random()*a3.length|0],S9[i],{eq:t?+a.includes(e.length+i):+(r[1]<r[0]),bot:new t6(Y.niv)})}Q?.send(x9()),T9()}function T9(){o7=`jeu`,f7=!1,i7.reveille(),q(`menu`).hidden=!0,eS(!0);let e=Z.J.get(a7);Object.assign($,v3(),{yaw:e.yaw}),e.inp=$;for(let t in e.vu)e.vu[t]=0;if(document.documentElement.style.setProperty(`--e`,K[e.kind].e),E9(),iS(),e7){let e=document.documentElement;e.requestFullscreen&&!document.fullscreenElement&&e.requestFullscreen().then(()=>dx(Y.orient||`auto`)).catch(()=>{})}navigator.wakeLock&&navigator.wakeLock.request(`screen`).catch(()=>{})}function E9(){let e=Z.J.get(a7),t=K[e.kind],n=Z.mode===`cache`,r=n?e.eq?`Sonar`:`Leurre`:t.a1.n;document.body.classList.toggle(`cc`,n),document.body.classList.toggle(`chercheur`,n&&!!e.eq);for(let[i,a,o]of[[`t1`,r,`Clic droit`],[`t2`,t.a2.n,`E`]])q(i).querySelector(`.case`).replaceChildren(C5(i===`t2`?t.a2.i:n?e.eq?`sonar`:`leurre`:t.a1.i)),q(i).querySelector(`span`).textContent=a,q(i).querySelector(`kbd`).textContent=o;q(`b1`).ariaLabel=r,q(`b2`).ariaLabel=t.a2.n,q(`b1`).replaceChildren(C5(n?e.eq?`sonar`:`leurre`:t.a1.i),J(`i`,`cd`)),q(`b2`).replaceChildren(C5(t.a2.i),J(`i`,`cd`))}function eS(e){e||(q(`noir`).hidden=!0),q(`hud`).hidden=!e,q(`tact`).hidden=!(e&&e7),document.body.classList.toggle(`jeu`,e)}function tS(){Z=null,eS(!1),aS(),i7.espace(!1),i7.lent(1);for(let e of[...(i7.J||new Map).keys()])i7.jet(e,!1);i7.silence(),Q?.close(),Q=null,o7=`menu`,q(`menu`).hidden=!1,h7()}function nS(){Z&&(Q?Q.role===`host`?(Z=null,eS(!1),aS(),o7=`salon`,q(`menu`).hidden=!1,f9()):(Z=null,eS(!1),aS(),q(`menu`).hidden=!1,o7=`salon`,p9()):tS())}var $=v3(),rS={};function iS(){!e7&&o7===`jeu`&&!E5.has(`bot`)&&q(`c`).requestPointerLock?.()?.catch?.(()=>{})}function aS(){document.pointerLockElement&&document.exitPointerLock()}var oS=(e,t,n)=>{$.yaw-=e*n,$.pitch=T5($.pitch-t*n,-1.5,1.5)};addEventListener(`mousemove`,e=>{document.pointerLockElement&&o7===`jeu`&&oS(T5(e.movementX,-300,300),T5(e.movementY,-300,300),.0021*Y.sens/100*(X.cam.fov/78))});var sS=!1;document.addEventListener(`pointerlockchange`,()=>{let e=!!document.pointerLockElement;!e&&sS&&o7===`jeu`&&!l7&&($.tir=$.saut=!1,r9()),sS=e});var cS=()=>{$.tir=!0;let e=Z?.J.get(a7),t=e&&K[e.kind].tir.rythme;t&&e.coupT>t.debut&&e.coupT<t.fin&&$.np++};addEventListener(`mousedown`,e=>{e7||o7!==`jeu`||f7||l7||(document.pointerLockElement?(e.button===0&&cS(),e.button===2&&$.n1++):(e.target===q(`c`)||q(`hud`).contains(e.target))&&iS())}),addEventListener(`mouseup`,e=>{!e7&&e.button===0&&($.tir=!1)}),addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`keydown`,e=>{if(e.target.tagName!==`INPUT`){if(e.code===`Escape`&&!q(`tiroir`).hidden)return S7();o7===`jeu`&&((e.code===`Tab`||e.code===`Space`)&&e.preventDefault(),e.repeat||f7||(rS[e.code]=1,e.code===`Space`&&($.saut=!0),(e.code===`ShiftLeft`||e.code===`ShiftRight`)&&$.ne++,e.code,e.code===`KeyE`&&$.n2++,e.code===`KeyR`&&$.nt++,e.code===`KeyF`&&$.n1++,e.code===`KeyC`&&($.pl=!$.pl),e.code===`KeyG`&&$.ng++,e.code===`Tab`&&(d7=!0),e.code===`Escape`&&r9()))}}),addEventListener(`keyup`,e=>{rS[e.code]=0,e.code===`Space`&&($.saut=!1),e.code===`Tab`&&(d7=!1)}),addEventListener(`blur`,()=>{for(let e in rS)rS[e]=0;$.saut=$.tir=!1});var lS={bt:`<circle cx="50" cy="50" r="30"/><path d="M50 4v24M50 72v24M4 50h24M72 50h24"/>`,bs:`<path d="M22 62 50 34l28 28M50 34v54"/>`,be:`<path d="m18 26 24 24-24 24M52 26l24 24-24 24"/>`,bc:`<path d="m26 14 24 22 24-22M26 86l24-22 24 22"/>`,bg:`<path d="M36 88V54L20 38M36 54l18-16M66 26q10 10 0 24M80 16q18 20 0 44"/>`};for(let e in lS)q(e).innerHTML=`<svg viewBox="0 0 100 100">${lS[e]}</svg>`;q(`b3`).append(J(`i`,`j`),J(`em`,``,`Territoire`));var uS=new Map,dS=q(`stick`),fS=0,pS=0,mS=(e,t,n,r)=>{e.addEventListener(`pointerdown`,n=>{if(n.pointerType===`mouse`&&!E5.has(`tact`))return;n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}let[r,i]=ux(n);uS.set(n.pointerId,{x:r,y:i}),t?.(r,i)}),e.addEventListener(`pointermove`,e=>{let t=uS.get(e.pointerId);if(!t)return;let[r,i]=ux(e);n?.(r-t.x,i-t.y,r,i),t.x=r,t.y=i});let i=e=>{uS.delete(e.pointerId)&&r?.(e)};e.addEventListener(`pointerup`,i),e.addEventListener(`pointercancel`,i)},hS=(e,t)=>{let n=e-fS,r=t-pS,i=w5(n,r);i>56&&(fS+=n*(1-56/i),pS+=r*(1-56/i),n*=56/i,r*=56/i),dS.style.left=fS+`px`,dS.style.top=pS+`px`,dS.firstChild.style.transform=`translate(${n}px,${r}px)`;let a=i<7?0:1;$.tx=n/56*a,$.tz=r/56*a};mS(q(`zg`),(e,t)=>{fS=e,pS=t,hS(e,t)},(e,t,n,r)=>hS(n,r),()=>{$.tx=$.tz=0,dS.firstChild.style.transform=``,dS.style.left=dS.style.top=``});var gS=(e,t)=>{let n=w5(e,t);oS(e,t,.0052*Y.sens/100*(_S?.62:1)*(1+Math.min(1,n/28))),vS=.25},_S=null,vS=0;mS(q(`zd`),null,gS);var yS=(e,t,n,r)=>mS(q(e),n=>{q(e).classList.add(`on`),t()},r?gS:null,()=>{q(e).classList.remove(`on`),n?.()});yS(`bt`,cS,()=>{$.tir=!1},!0),yS(`bs`,()=>{$.saut=!0},()=>{$.saut=!1},!0),yS(`be`,()=>$.ne++,null,!0),yS(`b1`,()=>$.n1++,null,!0),yS(`b2`,()=>$.n2++,null,!0),yS(`b3`,()=>$.nt++,null,!0),yS(`bc`,()=>{$.pl=!$.pl},null,!0),yS(`bg`,()=>$.ng++);var bS=e=>{e7&&Y.vibre&&navigator.vibrate?.(e)},xS=e=>Z.mode===`cache`?Z.gagnant?e.role===1:!e.eq:Z.mode===`equipes`?e.eq===Z.gagnant:e.id===Z.gagnant,SS=e=>Z.J.get(e)?.nom||`?`;function CS(e,t){let n=J(`p`,t?`m`:``,e);for(q(`fil`).append(n);q(`fil`).children.length>(e7?3:5);)q(`fil`).firstChild.remove();setTimeout(()=>n.remove(),5e3)}var wS=[];function TS(e,t,n,r,i){let a=wS.find(e=>e.t<=0);if(!a){if(wS.length>24)return;a={e:J(`span`)},q(`nombres`).append(a.e),wS.push(a)}Object.assign(a,{x:e+(Math.random()-.5)*.5,y:t+.7,z:n,t:i===`ping`?1.8:.8}),a.e.textContent=i===`ping`?r:Math.round(r),a.e.className=i===`ping`?`ping`:i?`f`:``,a.e.style.display=``}function ES(e,t,n,r){let i=Z?.J.get(t.id)||t,a=t.y;for(let n=0;n<70*X.q.dens;n++){let n=Math.random()*6.283,i=3+Math.random()*5,o=Math.random()*4;e.add.met(t.x+Math.cos(n)*i,a+o,t.z+Math.sin(n)*i,-Math.cos(n)*i*3.2-Math.sin(n)*6,(1-o)*2.4,-Math.sin(n)*i*3.2+Math.cos(n)*6,{k:1,r:.05,vie:.38,c:new H(r).toArray().map(e=>e*1.7),f:0})}e.colonne(t.x,a,t.z,1.5,18,r,1.5,{i:2.4}),e.spirale(t.x,a,t.z,6,r,1.1,{i:2}),e.dome(t.x,a+.5,t.z,14,r,1.3,{i:.9});for(let[n,i]of[[.02,7],[.3,11],[.55,15]])e.tm.push({t:n,f:()=>e.onde(t.x,a,t.z,i,r,.8,3)});let o=K[n].ter.debris||[`tole`,r];e.tm.push({t:.32,f:()=>e.lance(()=>o[0]===`signe`?`signe`+(Math.random()*8|0):o[0],i.x,a+.6,i.z,34,11,{haut:11,p:e=>({s:o[0]===`cube`||o[0]===`tole`?.08+Math.random()*.14:.16+Math.random()*.3,vie:1+Math.random(),g:6,c:o[0]===`cube`&&e%2?`#ff7a2a`:o[1],...o[2]})})})}var eC=0,tC=0,nC=(e,t=1.6)=>{q(`alerte`).textContent=e,tC=t};function rC(e){let t=Z.J.get(a7),n=X.fx,r=Z.J.get(e.id),i=r?.kind,a=i&&K[i].e,o=e.id===a7;if(e.t===`act`&&e.a===`leurre`){o&&(i7.grain(.25,null,`blanc`,.1,2600),nC(`Leurre lancé`,1)),i7.bip(e.q),n.gerbe(e.q.x,e.q.y+.1,e.q.z,5,[.9,.8,.5],3);return}let s={S:Z,X:n,A:i7,vue:X,me:t,P:r,e:a,m:o,vibre:bS};if(e.t===`act`){let[t,c,l]=by(r.yaw,r.pitch),u=r.x+t*.9,d=r.y+1.3+c*.9,f=r.z+l*.9;if(e.a===`tir`){i7.tir(i,o?null:r,o),o?(X.recul=Math.min(1.4,X.recul+(K[i].tir.recul||.38)),bS(8)):K[i].tir.contact||n.lueur(u,d,f,.3,a,.07,3),n.flash(u,d,f,2.4,a,.9,.07);return}if(i7.tech(e.a,r,o),o&&(X.secoue(e.a===`esquive`?.1:.35),bS(18)),s3[e.a]?.image?.(e,{...s,dx:t,dy:c,dz:l,vx:u,vy:d,vz:f}),e.a===`sonar`)for(let t=1;t<=3;t++)n.anneau(r.x,r.y+.9,r.z,e.r*t/3,`#ffd9a0`,.3+t*.18,1.4)}else if(d3[e.t])d3[e.t](e,s);else if(e.t===`impact`)n.impact(e,X.t),i7.impact(e);else if(e.t===`saut`)o&&i7.pas(r.sur,r,!0);else if(e.t===`atterrit`)i7.joue(e.m===`tissu`||e.m===`tapis`?`mou`:`metalM`,Math.min(.7,e.f*.04),o?null:e,.8),n.fumee(e.x,e.y+.1,e.z,3,[.6,.58,.54],.5,1.6,.6,.25),o&&(X.pli=Math.min(.8,e.f*.045));else if(e.t===`hit`){let t=e.de===a7&&!o;if(i7.touche(e,o,t),n.gerbe(e.x,e.y,e.z,e.fort?18:6,[1,.7,.35],e.fort?10:6),t&&(eC=1,q(`touche`).className=``,TS(e.x,e.y,e.z,e.d,e.fort),e.fort&&bS(25)),o){X.secoue(Math.min(.6,e.d*.03)),bS(Math.min(40,e.d*2));let t=Z.J.get(e.de);if(t&&t!==r){let e=J(`i`),n=Math.atan2(-(t.x-r.x),-(t.z-r.z))-$.yaw;e.style.transform=`rotate(${-n}rad)`,e.animate([{opacity:1},{opacity:0}],900).onfinish=()=>e.remove(),q(`dirs`).append(e)}}f3[e.src]?.image?.(e,s),e.src===`choc`&&X.secoue(1)}else if(e.t===`mort`){i7.mort(e),n.gerbe(e.x,e.y+1,e.z,40,[1,.6,.25],12),n.fumee(e.x,e.y+.8,e.z,14,[.12,.12,.13],1.3,3,1.4,.6),n.flash(e.x,e.y+1,e.z,8,`#ffb060`,4,.35),n.anneau(e.x,e.y+1,e.z,2.6,`#ffb060`,.35,2),n.onde(e.x,uy(e.x,e.z,e.y+.3)[0],e.z,4.2,a,.6),n.colonne(e.x,e.y,e.z,.9,7,a,.8),n.dome(e.x,e.y+.9,e.z,2.4,`#ffb060`,.35),n.lance(`tole`,e.x,e.y+.9,e.z,12,7,{p:()=>({s:.07+Math.random()*.13,vie:1.2,c:K[i].c.base})});let t=p3[e.src]||(e.src?.[0]===`T`?`dans son territoire`:``);CS(e.de===e.id||!Z.J.has(e.de)?SS(e.id)+` est en pièces`:`${SS(e.de)} démonte ${SS(e.id)} ${t}`,o||e.de===a7),e.de===a7&&!o&&(eC=1.6,q(`touche`).className=`k`,bS([20,30,50])),o&&(s7=e.de,X.secoue(1),bS(120),$.tir=!1)}else if(e.t===`nait`)n.anneau(e.x,e.y+.2,e.z,2,a,.5,2),n.lueur(e.x,e.y+1,e.z,1.6,a,.3,2),n.colonne(e.x,e.y,e.z,1,12,a,.9,{i:2.2}),n.onde(e.x,e.y,e.z,3,a,.6),r&&(r.nait=.45),r&&(r.nv=(r.nv|0)+1),o&&($.yaw=r.yaw,$.pitch=0,s7=null,r.inp=$,X.yl=void 0);else if(e.t===`zonehit`)n.zoneHit(e.z,Z,X.t),i7.zone(e.z),l3[e.z.y0]?.secoue&&t&&X.secoue(Math.max(0,.5-w5(e.z.x-t.x,e.z.z-t.z)*.05));else if(e.t===`zone`){let n=l3[e.z.y0]?.alerte?.(e.z,Z.ennemi(Z.J.get(e.z.id)||t,t),t);n&&nC(...n)}else if(e.t===`bip`)i7.bip(e,e.s),e.s&&t?.eq&&TS(e.x,e.y,e.z,`◉`,`ping`),o&&!e.s&&nC(`Tu as fait du bruit`,1.3),o&&e.s&&nC(`Le sonar t'a repéré`,1.6);else if(e.t===`trouve`)CS(`${SS(e.de)} a trouvé ${SS(e.id)}`,o||e.de===a7),i7.joue(`metalL`,.8,o||e.de===a7?null:e,.9),i7.grain(.7,o?null:e,`metal`,.5,900,{g:10}),n.flash(e.x,e.y+.8,e.z,6,`#ffb45c`,3,.4),n.anneau(e.x,e.y+.8,e.z,2.4,`#ffb45c`,.5,2.4),o&&(E9(),nC(`Trouvé ! Tu deviens chercheur`,2.6),X.secoue(.6),bS(120)),e.de===a7&&(eC=1.6,q(`touche`).className=`k`,bS([20,30,50]));else if(e.t===`ter`){i7.territoire(e.kind),i7.espace(!0);let i=K[e.kind];q(`titre`).hidden=!1,q(`titre`).style.setProperty(`--kt`,i.e),q(`titre`).querySelector(`small`).textContent=o?`Extension du territoire`:SS(e.id)+` étend son territoire`,function(e){let t=q(`titre`).querySelector(`strong`),n=0;t.setAttribute(`aria-label`,e.n),t.replaceChildren(...e.n.split(` `).flatMap(e=>{let t=J(`span`,`mot`);for(let r of e){let e=J(`span`,``,r);e.style.animationDelay=(n++*.028).toFixed(3)+`s`,t.append(e)}return[t,` `]})),m7(q(`titre`).querySelector(`i`),e),m7(q(`titre`).querySelector(`.fond`),e,1).style.setProperty(`--n`,e.jp.length*(e.ar?.5:e.tr?.64:1))}(i.ter),q(`titre`).querySelector(`em`).textContent=t&&Z.ennemi(r,t)?i.ter.contre:``,X.titreT=2.6,q(`titre`).classList.toggle(`large`,o),o&&(c7=1),ES(n,e,e.kind,i.e),X.ab=1.2,X.secoue(.8),n.flash(e.x,e.y+1.5,e.z,9,i.e,1.5,.7),n.anneau(e.x,e.y+1,e.z,12,i.e,.9,2),bS([40,60,120])}else if(e.t===`terfin`)i7.espace(!1),i7.joue(`verre`,1,null,.5),i7.joue(`verre`,.8,null,.8),i7.souffle(.7,null,4e3,200,.7,.6),X.secoue(.6),e.choc&&nC(e.choc===2?`Choc des territoires : les deux se brisent`:`Le territoire est brisé`,2);else if(e.t===`evite`)o&&nC(`Esquivé`,.7),r&&n.lueur(r.x,r.y+1,r.z,1,`#ffffff`,.15);else if(e.t===`pile`){let t=Z.piles[e.i];i7.joue(`clic`,.8,t,.8),i7.souffle(.4,t,500,3e3,.4,2),n.gerbe(t.x,t.y+.8,t.z,14,[.3,1,.5],5),o&&bS(20)}else if(e.t===`fin`){l7=.01,q(`noir`).hidden=!0;for(let e of Z.J.values())e.finA=xS(e)?1:-1;i7.corps(1,null,90,26,1.4),i7.joue(`metalL`,.8,null,.5)}}var iC=0,aC=new V;function oC(e,t){let n=Z.mode===`cache`,r=J(`table`),i=J(`tr`);n&&(t=[...t].sort((e,t)=>e.role-t.role||(t.tr??1e9)-(e.tr??1e9)));for(let e of n?[`Robot`,`Résultat`,`A trouvé`]:[`Robot`,`Éliminations`,`Démontages`])i.append(J(`th`,``,e));r.append(i);for(let e of t){let t=J(`tr`,e.id===a7?`moi`:``),i=J(`td`),a=J(`i`);a.style.setProperty(`--k`,Z.mode===`equipes`?e.eq?`#ff5146`:`#58b4ff`:K[e.kind].e),i.append(a,e.nom+`, `+K[e.kind].n),t.append(i,...n?[J(`td`,``,e.role?`Chercheur`:e.eq?`Trouvé après `+Math.max(1,Math.round((e.tr??Z.t)-20))+` s`:Z.etat===`fin`?`Jamais trouvé`:`Caché`),J(`td`,``,String(e.k))]:[J(`td`,``,String(e.k)),J(`td`,``,String(e.d))]),r.append(t)}return e.replaceChildren(r),e}var sC=0,cC=0,lC=e=>Math.round(e*100)/100,uC=e=>Math.round(e*1e3)/1e3,dC=performance.now(),fC=0,pC=0,mC=0,hC=0,gC=0,_C=0;function vC(e){if(requestAnimationFrame(vC),window.__arret)return;let t=Math.min(.1,(e-dC)/1e3);if(dC=e,yC(t,!0),document.visibilityState===`visible`&&(fC+=t,pC++,fC>2)){let e=pC/fC;fC=pC=0,o7===`jeu`&&(e<42&&X.ech>.55&&!_C?(gC&&e>hC*1.06&&(gC=0),gC||(hC=e),++gC>2?(_C=1,X.ech=Math.min(1,X.ech+.24)):X.ech=Math.max(.55,X.ech-.12),X.taille()):e>57&&X.ech<1&&++mC>4&&(mC=0,X.ech=Math.min(1,X.ech+.06),X.taille())),window.__ips=e}}function yC(e,t){if(Z&&o7===`jeu`){(function(e){let t=Z.J.get(a7);if(!t)return;if(f7){$.mx=$.mz=0,$.tir=$.saut=!1;return}if(e7?($.mx=$.tx||0,$.mz=$.tz||0):E5.has(`bot`)||($.mx=(rS.KeyD||rS.ArrowRight?1:0)-(rS.KeyA||rS.ArrowLeft?1:0),$.mz=(rS.KeyS||rS.ArrowDown?1:0)-(rS.KeyW||rS.ArrowUp?1:0)),_S=null,q(`bc`).classList.toggle(`act`,!!t.pl),Z.mode===`cache`)return;let n=.13;for(let e of Z.J.values())if(Z.ennemi(t,e)&&!e.mort){let r=e.x-t.x,i=e.y+xv(e)-t.y-bv(t),a=e.z-t.z,o=w5(r,i,a),s=Math.atan2(-r,-a)-$.yaw,c=Math.atan2(i,w5(r,a))-$.pitch,l=Math.atan2(Math.sin(s),Math.cos(s)),u=w5(l,c);u<n*(1+2/o)&&o<26&&my(t,e,1.3)&&(n=u,_S={da:l,b:c,w:u,l:o})}if(vS-=e,e7&&_S&&($.tir||vS>0||w5($.mx,$.mz)>.2)){let t=Math.min(1,e*($.tir?5:2.6));$.yaw+=_S.da*t,$.pitch+=_S.b*t}})(e);let n=f7&&!Q?0:function(e){let t=Z.ralenti,n=1;t.t>0&&(t.t-=e,n=t.k),i7.lent(n);let r=e*n;if(Z.mort)return 0;let i=Z.J.get(a7);for(E5.has(`bot`)&&i&&(i.auto??=new t6(2));r>1e-5;){let e=Math.min(r,1/60);r-=e;for(let t of Z.J.values())if(t.bot&&Z.auth?t.bot.pense(Z,t,e):t===i&&i.auto&&i.auto.pense(Z,t,e),t.net&&!t.own){let n=t.net;n.t+=e;let r=Math.min(n.t+.03,.16),i=1-Math.exp(-18*e);if(t.x+=(n.x+n.vx*r-t.x)*i,t.y+=(n.y+n.vy*r-t.y)*i,t.z+=(n.z+n.vz*r-t.z)*i,t.vx=n.vx,t.vy=n.vy,t.vz=n.vz,t.yawN!==void 0){let e=t.yawN-t.yaw;t.yaw+=Math.atan2(Math.sin(e),Math.cos(e))*i}}for(Z.pas(e);Z.fx.length;)rC(Z.fx.shift())}return e*n}(e);if(!Z)return;(function(e){if(!Q)Z.ev.length=0;else if(Z.auth)Z.ev.length&&(Q.send({t:`e`,e:Z.ev}),Z.ev=[]),(sC+=e)>.045&&(sC=0,Q.fast({t:`s`,q:++cC,T:lC(Z.t),J:[...Z.J.values()].map(e=>[e.id,lC(e.x),lC(e.y),lC(e.z),lC(e.vx),lC(e.vy),lC(e.vz),uC(e.yaw),uC(e.pitch),lC(e.hp),lC(e.jauge),lC(Math.max(0,e.c1)),lC(Math.max(0,e.c2)),e.k,e.d,+!!e.ground|(e.jet?2:0)|(e.cf>-1?4:0)|(e.pl?8:0)])}));else if((sC+=e)>.03){sC=0;let e=Z.J.get(a7);e&&Q.fast({t:`i`,q:++cC,nv:e.nv|0,p:[e.x,e.y,e.z,e.vx,e.vy,e.vz,$.yaw,$.pitch,e.vol].map(uC),f:+!!$.tir|(e.ground?2:0)|(e.jet?4:0)|(e.pl?8:0),mx:lC($.mx),mz:lC($.mz),n:v9.map(e=>$[e])})}})(e),l7&&(l7+=e)>2.4&&l7<90&&(l7=99,function(){aS(),eS(!1);let e=Z.gagnant,t=Z.J.get(a7),n=xS(t),r=Z.mode===`cache`,i=[...Z.J.values()].sort((e,t)=>t.k-e.k||e.d-t.d),a=!Q||Q.role===`host`,o=oC(J(`div`),i);x7(r?e?`Tout le monde est trouvé`:`Les cachés gagnent`:n?`Victoire`:Z.mode===`equipes`?`Défaite`:(Z.J.get(e)?.nom||`?`)+` gagne`,[...r?[J(`p`,``,n?`Bien joué, tu fais partie des gagnants.`:t.role?`Il en restait à trouver.`:`Tu as été trouvé. Change de planque la prochaine fois.`)]:[],o,...a?[w7(`Rejouer`,()=>{q(`tiroir`).hidden=!0,b7=null,w9()}),w7(Q?`Revenir au salon`:`Menu`,()=>{b7=null,q(`tiroir`).hidden=!0,nS()},`sec`)]:[J(`p`,`note`,`L'hôte peut relancer la partie.`)]],nS)}()),c7=Math.max(0,c7-e/1.5);let r=Z.J.get(a7);if(r){i7.or={x:r.x,y:r.y+bv(r),z:r.z,yaw:$.yaw},f7||i7.ambiance(e,ey(r));for(let e of Z.J.values())i7.jet(e.id,e.jet&&!e.mort&&!f7,e===r?null:e)}t&&(X.image(Z,a7,n,{cine:c7>.22?c7:0,tueur:s7,vi:r?Math.max(0,.5-r.hp/r.max):0,pas:e=>i7.pas(e.sur||uy(e.x,e.z,e.y)[1],e,e.id===a7)}),function(e){let t=Z.J.get(a7);if(!t)return;K[t.kind];let n=(e,t)=>{let n=q(e);n.textContent!==t&&(n.textContent=t)};n(`pv`,String(Math.ceil(t.hp)));let r=t.hp/t.max,i=document.querySelector(`.vie`);i.children[0].style.transform=i.children[1].style.transform=`scaleX(${r})`,i.classList.toggle(`bas`,r<.35);let a=document.querySelector(`.vol`);a.firstChild.style.transform=`scaleX(${t.vol/100})`,a.classList.toggle(`vide`,t.vol<28);for(let[e,n,r]of[[`t1`,`b1`,t.c1],[`t2`,`b2`,t.c2]]){let i=r>.05?r<1?r.toFixed(1):String(Math.ceil(r)):``;if(e7){let e=q(n).lastChild;e.textContent!==i&&(e.textContent=i),e.style.display=i?``:`none`}else{let n=q(e).classList.contains(`off`);q(e).classList.toggle(`off`,!!i),n!==!!i&&q(e).classList.toggle(`pret`,n),q(e).style.setProperty(`--cd`,Math.min(1,r/K[t.kind][e===`t1`?`a1`:`a2`].cd).toFixed(3));let a=q(e).querySelector(`b`);a.textContent!==i&&(a.textContent=i)}}let o=t.jauge>=100;q(`t3`).classList.toggle(`plein`,o),q(`ja`).style.strokeDasharray=t.jauge+` 100`;let s=q(`t3`).querySelector(`b`),c=o?`R`:Math.floor(t.jauge)+` %`;s.textContent!==c&&(s.textContent=c),q(`b3`).classList.toggle(`plein`,o),q(`b3`).firstChild.style.height=t.jauge+`%`,q(`viseur`).classList.toggle(`sur`,!!_S&&_S.w<.06),q(`viseur`).style.setProperty(`--o`,(X.recul*9+w5(t.vx,t.vz)*.5).toFixed(1)+`px`);let{rythme:l,cad:u}=K[t.kind].tir,d=!!l&&t.coupT<l.montre;if(q(`rythme`).classList.toggle(`on`,d),d&&(q(`ry`).setAttribute(`r`,20+Math.max(0,u-t.coupT)*60),q(`rythme`).classList.toggle(`bon`,t.coupT>l.debut&&t.coupT<l.fin)),eC=Math.max(0,eC-e*4),q(`touche`).style.opacity=Math.min(1,eC),tC>0&&(tC-=e)<=0&&(q(`alerte`).textContent=``),Z.mode===`cache`){let e=Math.ceil(20-Z.t),r=Z.prep&&!!t.eq&&!l7;q(`noir`).hidden=!r,r&&n(`compte`,String(e)),tC<=0&&n(`alerte`,Z.prep&&!t.eq?`Cache-toi : ${e} s`:``)}else tC<=0&&n(`alerte`,t.mort?``:K[t.kind].conseil?.(t,e7)||(o&&!Z.ter?e7?`Ton territoire est prêt`:`R : étends ton territoire`:``));if(q(`mortm`).hidden=!t.mort||!!l7,t.mort){let e=Z.J.get(s7);q(`mortm`).innerHTML=``,q(`mortm`).append(J(`b`,``,e&&e!==t?e.nom+` t'a démonté`:`En pièces`),J(`span`,``,`Remontage dans `+Math.max(1,Math.ceil(t.mort))+` s`))}X.titreT=(X.titreT||0)-e,X.titreT<=0&&(q(`titre`).hidden=!0);for(let t of wS)t.t>0&&(t.t-=e,t.y+=e*1.1,aC.set(t.x,t.y,t.z).project(X.cam),t.t<=0||aC.z>1?(t.e.style.display=`none`,t.t>0&&(t.t=0)):(t.e.style.transform=`translate(${(aC.x+1)/2*lx.w}px,${(1-aC.y)/2*lx.h}px) translate(-50%,-50%)`,t.e.style.opacity=Math.min(1,t.t*3)));if((iC-=e)>0)return;iC=.25;let f=Math.max(0,Z.prep?20-Z.t:Z.duree-Z.t);n(`chrono`,Math.floor(f/60)+`:`+String(Math.floor(f%60)).padStart(2,`0`));let p=[...Z.J.values()].sort((e,t)=>t.k-e.k||e.d-t.d);q(`score`).replaceChildren(...Z.mode===`cache`?[0,1].map(e=>{let n=J(`span`,t.eq===e?`moi`:``,e?`Chercheurs`:`Cachés`);return n.style.setProperty(`--k`,e?`#ffb45c`:`#7fd8c0`),n.append(J(`b`,``,String(p.filter(t=>t.eq===e).length))),n}):Z.mode===`equipes`?[0,1].map(e=>{let n=J(`span`,t.eq===e?`moi`:``,e?`Rouge`:`Bleue`);return n.style.setProperty(`--k`,e?`#ff5146`:`#58b4ff`),n.append(J(`b`,``,String(p.filter(t=>t.eq===e).reduce((e,t)=>e+t.k,0)))),n}):[...new Set([p[0],p[1],t])].filter(Boolean).slice(0,3).map(e=>{let n=J(`span`,e===t?`moi`:``,e.nom);return n.style.setProperty(`--k`,K[e.kind].e),n.append(J(`b`,``,String(e.k))),n})),X.ecran(p.map(e=>({n:e.nom,k:e.k,c:K[e.kind].e,moi:e===t})),{equipes:`Équipes`,cache:`Cache-cache`}[Z.mode]||`Chacun pour soi`),q(`tab`).hidden=!d7,d7&&oC(q(`tab`),p)}(e))}else t&&X.c&&function(e){let t=bC.J.get(`v`);if(t&&t.kind===Y.perso||(t={id:`v`,kind:Y.perso,x:-3.36,y:.1,z:.16,vx:0,vy:0,vz:0,yaw:0,pitch:0,hp:1,mort:0,inv:0,ground:!0,anT:9,cf:0,esq:0,renv:0,an:``,main:!0},bC.J.set(`v`,t),xC=0),xC+=e,t.anT+=e,SC){SC=0,xC=-1,wC=0,t.an=`geste`,t.geste=[1,4,0][Math.random()*3|0],t.anT=0,t.nait=.45;let e=K[t.kind].e;X.fx.onde(t.x,t.y,t.z,3.4,e,.7,3),X.fx.colonne(t.x,t.y,t.z,1.1,8,e,.8),X.fx.gerbe(t.x,t.y+.2,t.z,26,new H(e).toArray(),7,{ny:.8})}if(bC.ter&&(bC.ter.t+=e)>7.5&&(bC.ter=null),q(`menu`).classList.toggle(`montre`,!!bC.ter),xC>3.6){xC=0,t.anT=0,t.main=!t.main;let e=Math.random();t.an=e<.35?`tir`:e<.7?K[t.kind].a2.i:`geste`,t.geste=Math.random()*3|0}CC||(wC*=Math.exp(-.5*e)),t.yaw=Math.PI*0+.28+Math.sin(X.t*.4)*.22+wC;let n=lx.w<760;X.image(bC,null,e,{menu:(e,r)=>{let i=t.x,a=t.y,o=t.z,s=Math.sin(r*.13)*.12,c=bC.ter?Math.min(1,bC.ter.t*.8)*Math.min(1,(7.5-bC.ter.t)*1.2):0,l=c*c*(3-2*c);e.fov=(n?53:40)+l*(n?18:24),e.rotation.set(0,0,0),e.position.set(i-1.7+s*4-l*.6,a+1.35-l*.55,o-5.3-l*(n?0:.7)),e.lookAt(i,a+(n?-.35+l*.9:.72+l*.9),o),e.updateProjectionMatrix()}})}(e)}var bC={J:new Map,ter:null},xC=0,SC=0,CC=0;q(`c`).addEventListener(`pointerdown`,e=>{o7===`menu`&&(CC=e.clientX||1)}),addEventListener(`pointermove`,e=>{CC&&o7===`menu`&&(wC+=(e.clientX-CC)*.011,CC=e.clientX||1)}),addEventListener(`pointerup`,()=>{CC=0});var wC=0;try{let e=new Worker(URL.createObjectURL(new Blob([`setInterval(()=>postMessage(0),33)`]))),t=performance.now();e.onmessage=()=>{let e=performance.now();document.visibilityState===`hidden`&&Q&&Z&&e-dC>200&&yC(Math.min(.1,(e-t)/1e3),!1),t=e}}catch{}addEventListener(`resize`,()=>{r7(),X.c&&X.taille()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&o7===`jeu`&&!Q&&r9()}),addEventListener(`pagehide`,()=>Q?.close()),(async()=>{let e=0;try{document.fonts.load(`700 30px "Saira Variable"`).catch(()=>{}),await X.charge(()=>{q(`charge`).querySelector(`u`).style.transform=`scaleX(${Math.min(1,++e/17)})`})}catch(e){console.error(e),q(`charge`).querySelector(`span`).textContent=`Le jeu n'a pas pu démarrer : il faut un navigateur récent avec la 3D (WebGL 2) activée.`;return}w3(),X.cam.fov=40,q(`menu`).hidden=!1,h7(),setTimeout(()=>X.prepare([Y.perso]),1200),requestAnimationFrame(vC),q(`charge`).style.opacity=0,setTimeout(()=>{q(`charge`).hidden=!0},650);let t=y5(E5.get(`salon`)),n=()=>{t.length===5&&c9(t)};e7&&!Y.orient?function(e){x7(`Comment veux-tu jouer ?`,[J(`p`,`note`,`Tu pourras changer dans les réglages, même en pleine partie.`),...[[`portrait`,`En portrait`,`Téléphone debout, à deux pouces.`],[`paysage`,`En paysage`,`Téléphone couché, vue plus large.`],[`auto`,`Comme je le tiens`,`L'écran suit ton téléphone.`]].map(([e,t,n])=>{let r=w7(t,(e=>()=>{t9(e),S7()})(e),`sens `+e);return r.prepend(J(`i`)),r.append(J(`small`,``,n)),r})],()=>{Y.orient||t9(`auto`),e?.()})}(n):n()})(),E5.has(`debug`)&&(window.JEU={get S(){return Z},R:X,A:i7,M:Y,E:$,demarre:w9,reagit:rC,get room(){return Q},get etat(){return o7},avance(e,t=0){for(let n=0;n<e;n+=1/60)yC(1/60,t);yC(1/60,!0)},choisit:y7});