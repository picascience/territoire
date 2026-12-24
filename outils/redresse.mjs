// redresse un quadrilatère de photo en texture : node rect.mjs src out w h x0,y0 x1,y1 x2,y2 x3,y3 (hg hd bd bg, repère 1200x1600)
import { createRequire } from 'module'; const require = createRequire(import.meta.url); const sharp = require('sharp');
const [,, src, out, W, H, ...q] = process.argv; const P = q.map(s => s.split(',').map(Number)); const w = +W, h = +H;
const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true }); const k = info.width / 1200;
// homographie carré unité -> quad
const [a, b, c, d] = P.map(p => [p[0] * k, p[1] * k]); const sx = a[0]-b[0]+c[0]-d[0], sy = a[1]-b[1]+c[1]-d[1], dx1=b[0]-c[0],dx2=d[0]-c[0],dy1=b[1]-c[1],dy2=d[1]-c[1],D=dx1*dy2-dx2*dy1;
const g=(sx*dy2-dx2*sy)/D,hh=(dx1*sy-sx*dy1)/D; const m=[b[0]-a[0]+g*b[0],d[0]-a[0]+hh*d[0],a[0],b[1]-a[1]+g*b[1],d[1]-a[1]+hh*d[1],a[1]];
const o = Buffer.alloc(w*h*3); for (let y=0;y<h;y++) for (let x=0;x<w;x++){ const u=(x+.5)/w,v=(y+.5)/h,z=g*u+hh*v+1; const X=Math.max(0,Math.min(info.width-1.01,(m[0]*u+m[1]*v+m[2])/z)),Y=Math.max(0,Math.min(info.height-1.01,(m[3]*u+m[4]*v+m[5])/z)); const x0=X|0,y0=Y|0,fx=X-x0,fy=Y-y0; for(let i=0;i<3;i++){const A=(xx,yy)=>data[(yy*info.width+xx)*3+i]; o[(y*w+x)*3+i]=(A(x0,y0)*(1-fx)+A(x0+1,y0)*fx)*(1-fy)+(A(x0,y0+1)*(1-fx)+A(x0+1,y0+1)*fx)*fy;} }
await sharp(o,{raw:{width:w,height:h,channels:3}}).jpeg({quality:92}).toFile(out);
