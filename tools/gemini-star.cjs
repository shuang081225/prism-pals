const fs=require('fs')
const pathUtil = require('node:path')
const asset = ext => pathUtil.join(__dirname, '../assets/gemini-star.' + ext)
const palette=['171421']
const size=65, pix=new Map, set=(x,y,c)=>pix.set((32+y)*size+x+32,c)
function inside(x,y){return Math.abs(x)<=24&&Math.abs(y)<=24&&Math.hypot(26-Math.abs(x),26-Math.abs(y))>=25.85}
palette.push(...'f94643 f55052 e6596c d56388 b66db1 9879d2 7683e7 5486f6 4286fb 3185ff f87d35 fca421 f9c50e d5bd35 c1be41 a8cf3d fffffc cc7e8d 9a91b1 6da8a8 54b786 3999cf 3b90f0 2e8bf4 3298de 2c9dd3 29aaa7 24b58a 1ebb6e 13c260 86c364'.split(' '))
// Each anchor stores x, y and palette index relative to the star center.
const anchors=[[0,-21,1],[0,-16,2],[0,-12,4],[0,-6,7],[0,0,23],[0,4,25],[0,10,27],[0,15,28],[0,19,29],[0,23,30],[-20,0,13],[-14,0,13],[-12,-3,12],[-10,-5,11],[-10,-1,15],[-9,3,16],[-6,-6,18],[-6,-10,3],[-6,-1,20],[-6,4,21],[-5,8,21],[-3,0,22],[-3,-4,19],[4,-10,6],[5,-5,9],[5,0,10],[5,5,24],[4,9,26],[10,0,10],[22,0,10]]
for(let y=-24;y<=24;y++)for(let x=-24;x<=24;x++){
if(!inside(x,y))continue
let rgb=[0,0,0],total=0
for(let [u,v,i] of anchors){let w=1/(1+(u-x)**2+(v-y)**2)**1.65;total+=w;Buffer.from(palette[i],'hex').forEach((n,j)=>rgb[j]+=n*w)}
let best=Infinity,c=0
palette.forEach((p,i)=>{if(!i||i===17)return;let err=Buffer.from(p,'hex').reduce((a,n,j)=>a+(n-rgb[j]/total)**2,0);if(err<best){best=err;c=i}})
set(x,y,c)
}
const stars=[[-3,-3,3],[4,2,2],[0,8,1],[1,-7,1],[-8,0,1],[-2,1,1],[1,0,1]]
function sparkle(x,y,r){let a=[];for(let i=-r;i<=r;i++)a.push((32+y)*65+32+x+i,(32+y+i)*65+32+x);return [...new Set(a)]}
const path=a=>a.map(k=>'M'+(k%65)+' '+Math.floor(k/65)+'h1v1h-1Z').join('')
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="325" height="325" viewBox="0 0 65 65" shape-rendering="crispEdges">\n<title>虹晶四芒星</title>\n<style>@media(prefers-reduced-motion:no-preference){.glint{animation:shine 2.4s steps(5) infinite}}@keyframes shine{0%,100%{opacity:.15}25%{opacity:1}60%{opacity:.35}}</style>\n'
palette.forEach((p,i)=>{let a=[...pix.keys()].filter(k=>pix.get(k)===i);if(a.length)svg+='<path fill="#'+p+'" d="'+path(a)+'"/>\n'})
stars.forEach(([x,y,r],i)=>{for(let j=0;j<=r;j++)svg+='<path class="glint" style="animation-delay:-'+(i*.39+j*.1).toFixed(2)+'s" fill="white" d="'+path(sparkle(x,y,j))+'"/>\n'})
fs.writeFileSync(asset('svg'),svg+'</svg>')
let out=[],put=(...a)=>out.push(...a),str=s=>put(...Buffer.from(s)),n=260
str('GIF89a');put(4,1,4,1,244,0,0);for(let i=0;i<32;i++)put(...Buffer.from(palette[i]||'000000','hex'))
put(33,255,11);str('NETSCAPE2.0');put(3,1,0,0,0)
for(let t=0;t<24;t++){
let m=new Map(pix)
stars.forEach(([x,y,r],i)=>{let phase=(t+i*4)%24;let j=Math.round(r*Math.max(0,1-Math.abs(phase-7)/7));if(j||!i)sparkle(x,y,j).forEach(k=>m.set(k,17))})
put(33,249,4,0,10,0,0,0,44,0,0,0,0,4,1,4,1,0,5)
let bytes=[],v=0,b=0;function code(z){v|=z<<b;b+=6;if(b>=8){bytes.push(v&255);b-=8;v>>=8}}
// Reset the GIF dictionary every 28 pixels to keep six-bit codes.
for(let k=0;k<n*n;k++){if(k%28===0)code(32);code(m.get(Math.floor(k/n/4)*65+Math.floor(k%n/4))||0)}
code(33);if(b)bytes.push(v);while(bytes.length){let a=bytes.splice(0,255);put(a.length,...a)}put(0)
}
put(59);fs.writeFileSync(asset('gif'),Buffer.from(out))
