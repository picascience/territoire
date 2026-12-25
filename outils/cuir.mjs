// node outils/cuir.mjs <dossier des textures> : cuir et filet du fauteuil, à la suite de textures.mjs
import sharp from 'sharp'; const O=process.argv[2],N=512;
const H=(x,y)=>{let n=Math.imul(x,374761393)+Math.imul(y,668265263)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296},mod=(a,n)=>((a%n)+n)%n;
const save=(n,f)=>{const o=Buffer.alloc(N*N*3);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const c=f(x,y),i=(y*N+x)*3;for(let k=0;k<3;k++)o[i+k]=Math.max(0,Math.min(255,c[k]))}return sharp(o,{raw:{width:N,height:N,channels:3}}).jpeg({quality:92}).toFile(`${O}/${n}.jpg`)};
// grain : cellules de Voronoï périodiques
await save('cuir',(X,Y)=>{const g=52,x=X/N*g,y=Y/N*g,i=x|0,j=y|0;let a=9,b=9;for(let u=-1;u<2;u++)for(let v=-1;v<2;v++){const p=i+u,q=j+v,d=Math.hypot(p+H(mod(p,g),mod(q,g))-x,q+H(mod(p,g)+99,mod(q,g))-y);if(d<a){b=a;a=d}else if(d<b)b=d}const e=Math.min(1,(b-a)*3.2),t=26+e*15+(H(X,Y)-.5)*3;return[t,t,t*1.05]});
await save('maille',(X,Y)=>{const g=32,u=X/N*g,v=Y/N*g,j=v|0,x=(u+(j%2)*.5)%1-.5,y=v%1-.5,d=Math.hypot(x*1.1,y*1.25),t=d<.27?7:22+Math.cos(d*9)*-9+(H(X,Y)-.5)*7;return[t,t*.98,t*.96]});
