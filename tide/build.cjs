const fs = require('node:fs')
const cfg = require('./layout.json')
process.chdir(__dirname)
const source = fs.readFileSync('demo/home.svg','utf8')
const home = source.replace('translate(812 264)', 'translate(812 '+cfg.homeCenterY+') scale('+cfg.homeScale+')" opacity="'+cfg.homeOpacity)
  .replace(/<use href="#(work|show)"\/>/g,'<use transform="scale('+cfg.orbitDolphinScale+')" href="#$1"/>')
  .replace(/translate\((-?[\d.]+)px,(-?[\d.]+)px\) rotate/g,(_,x,y)=>'translate('+Number(x*cfg.orbitWidth).toFixed(2)+'px,'+y+'px) rotate')
  .replace('<g fill="none" stroke-width="1.3">','<g transform="scale('+cfg.orbitWidth+' 1)" fill="none" stroke-width="1.3">')
  .replace('<g class="blink" fill="#ffe6ae">','<g transform="scale('+cfg.orbitWidth+' 1)" class="blink" fill="#ffe6ae">')
fs.writeFileSync('plugin/assets/home.svg',home)
function sea(canvas,side){
 const c=canvas.getContext('2d');
 function draw(){
 const w=canvas.clientWidth,h=canvas.clientHeight;
 if(!w||!h)return;
 const d=Math.min(2,devicePixelRatio);canvas.width=w*d;canvas.height=h*d;c.scale(d,d);
 let seed=435,rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const glow=(x,y,r,v)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,v);g.addColorStop(1,v.slice(0,7)+'00');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
 const star=(x,y,r,col)=>{c.beginPath();c.moveTo(x,y-r);for(let k=0;k<4;k++){let a=k*Math.PI/2;c.quadraticCurveTo(x,y,x+r*Math.cos(a),y+r*Math.sin(a))}c.fillStyle=col;c.fill()};
 c.fillStyle=side?'#0c1525':'#070e1c';c.fillRect(0,0,w,h);
 glow(w*.77,h*.17,w*.68,'#254d8160');glow(0,h*.92,w*.6,'#12588567');
 glow(w,h*.98,w*.45,'#20789958');
 for(let i=0;i<(side?135:890);i++){
  const x=rand()*w,y=rand()*h,r=rand()**6;
  c.globalAlpha=(side?.42:.58)*(.1+.9*r);
  if(!side&&x>.17*w&&x<.83*w&&y>120)c.globalAlpha*=.34;
  c.fillStyle='#d7eeff';c.beginPath();c.arc(x,y,.3+r*.8,0,7);c.fill()
 }
 c.globalAlpha=1;
 for(let i=0;i<3;i++){
  c.beginPath();c.ellipse(w*.58,-h*.5,w*(.77+i*.055),h*.69,-.29,0,7);
  c.lineWidth=.7;c.strokeStyle=i===0?'#ecc98836':'#a3d5ff16';c.stroke()
 }
 for(let j=0;j<2;j++)for(let i=0;i<45;i++){
  const r=i/45;c.beginPath();
  for(let x=0;x<=w+3;x+=3){
   const q=x/w, y=h-(side?100:62)-Math.pow(Math.abs(q-.5)*2,2)*(side?34:157)+
    (side?17:37)*Math.sin(q*7+r*1.5+j*2)+r*(side?76:117);
   c.lineTo(x,y);
  }
  c.lineWidth=i===0?1:.55;c.strokeStyle=i===0?'#bbebff64':j?'#8aabfc28':'#60e9f52d';c.stroke()
 }
 if(side){
  const y=h-178;
  c.save();c.translate(w/2,y);c.scale(w/248,w/248);
  const path=new Path2D('M -4 45 Q 8 11 -27 6 Q -57 0 -70 -38 Q -40 -32 -20 -25 Q -4 -19 0 -5 Q 16 -28 61 -28 Q 53 -3 30 7 Q 9 13 6 46 Z');
  const g=c.createLinearGradient(-51,-32,48,18);
  ['#91bffe','#f2e8ff','#83dcee','#788acf'].forEach((v,i)=>g.addColorStop(i/3,v));c.fillStyle=g;c.globalAlpha=.85;c.fill(path);c.strokeStyle='#d9f5ff';c.stroke(path);
  c.strokeStyle='#5979c476';for(let i=0;i<7;i++){c.beginPath();c.moveTo(0,40);c.quadraticCurveTo(i-6,-4,-65+i*5,-34+i*2);c.stroke();c.beginPath();c.moveTo(3,40);c.quadraticCurveTo(2+i,2,58-i*4,-25+i*2);c.stroke()}
  c.globalAlpha=1;for(let [x,v,r] of [[-73,8,5],[21,-45,6],[70,-3,4],[-33,-59,3]])star(x,v,r,'#ffdfab');c.restore()
 }else{
 for(let [x,y,r] of [[.12,.24,5],[.87,.15,7],[.94,.42,3],[.065,.65,4],[.31,.09,3]]){glow(x*w,y*h,r*4,'#8ecbff66');star(x*w,y*h,r,'#e9f8ff')}
 }
 }
 new ResizeObserver(draw).observe(canvas);draw()
}

const {createCanvas}=require('@napi-rs/canvas'), devicePixelRatio=1, ResizeObserver=class{observe(){}}
const canvas=createCanvas(1624,1128);canvas.clientWidth=1624;canvas.clientHeight=1128;sea(canvas,false);require('fs').writeFileSync('tide-bg.png',canvas.toBuffer('image/png'))
