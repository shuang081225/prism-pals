const fs=require('fs'),{createCanvas}=require('@napi-rs/canvas'),sharp=require('sharp');
global.document={createElement:()=>createCanvas(1,1)};
const file=fs.readFileSync('../src/prism-pals.js','utf8');
// Expose the existing duet only to this offline frame exporter.
eval(file.replace('play, pause, seek,','pose(t){ ordinary(0);frozen.getContext("2d").clearRect(0,0,544,344);frozen.getContext("2d").drawImage(cv,0,0);clock=0;duet(t); },play, pause, seek,'));
const cv=createCanvas(544,344),actor=PrismPals.create(cv,{autoplay:false});
const w=204,h=129,atlas=createCanvas(w*30,h*14),c=atlas.getContext('2d'),card=createCanvas(816,460),g=card.getContext('2d');
for(let i=0;i<420;i++){
 if(i<360)actor.seek(i/30);else actor.pose((i-360)*2.16/60);
 c.drawImage(cv,(i%30)*w,Math.floor(i/30)*h,w,h);
 g.fillStyle='#0a1223';g.fillRect(0,0,816,460);
 g.fillStyle='#637ca1';g.fillRect(130,393,556,2);
 g.drawImage(cv,136,58);
 const buf=card.toBuffer('image/jpeg',94);let off=0;while(off<buf.length)off+=fs.writeSync(1,buf,off,buf.length-off);
}
(async()=>{
const png=await sharp(atlas.toBuffer('image/png')).png({palette:true,colours:192,dither:0,effort:3}).toBuffer();
let old=fs.readFileSync('assets/old-chat.svg','utf8');
const bg=old.slice(old.indexOf('<radialGradient'),old.indexOf('</radialGradient>')+17);
const dots=old.slice(old.indexOf('<rect width="1624"'),old.indexOf('<g transform="translate(1510'));
const sprite=`<defs><clipPath id="window"><rect width="204" height="129"/></clipPath></defs><g clip-path="url(#window)"><g class="sheetY"><image width="6120" height="1806" class="sheetX" href="data:image/png;base64,${png.toString('base64')}"/></g></g>`;
const css=`<style>
@keyframes cols{from{transform:translateX(0)}to{transform:translateX(-6120px)}}
@keyframes rows{from{transform:translateY(0)}to{transform:translateY(-1806px)}}
@media(prefers-reduced-motion:no-preference){
.sheetY{animation:rows 14s steps(14,end) infinite}
.sheetX{animation:cols 1s steps(30,end) infinite}
}
</style>`;
fs.writeFileSync('assets/chat.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="1624" height="1128" viewBox="0 0 1624 1128"><title>Prism Pals Ocean · 14s</title>${css}<defs>${bg}</defs>${dots}<g transform="translate(1395 785)">${sprite}</g></svg>`);
fs.writeFileSync('close.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="612" height="387" viewBox="0 0 204 129">${css}${sprite}</svg>`);
fs.writeFileSync('.atlas.png',png);
})()
